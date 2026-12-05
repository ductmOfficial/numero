import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMessages } from "../lib/i18n";
import { ShareImage } from "./ShareImage";

const t = getMessages("vi").report.share;
const ROWS = [
  { name: "Đường đời", value: "11", title: "Người truyền cảm hứng" },
  { name: "Nhân cách", value: "—", title: "" },
];

const fillText = vi.fn<(text: string) => void>();
const click = vi.fn<() => void>();
const createObjectURL = vi.fn<(blob: Blob) => string>(() => "blob:numero");

beforeEach(() => {
  const ctx = {
    fillRect: vi.fn(),
    fillText,
    beginPath: vi.fn(),
    roundRect: vi.fn(),
    fill: vi.fn(),
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D,
  );
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((done) => {
    done(new Blob(["png"], { type: "image/png" }));
  });
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(click);
  Object.defineProperty(document, "fonts", {
    value: { ready: Promise.resolve() },
    configurable: true,
  });
  URL.createObjectURL = createObjectURL;
  URL.revokeObjectURL = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
  fillText.mockReset();
  click.mockReset();
  Reflect.deleteProperty(navigator, "canShare");
  Reflect.deleteProperty(navigator, "share");
});

describe("ShareImage", () => {
  it("draws the numbers once the font is ready and describes them", async () => {
    render(<ShareImage rows={ROWS} t={t} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("Ảnh chia sẻ: Đường đời 11, Nhân cách —");
    await waitFor(() => {
      expect(fillText).toHaveBeenCalledWith("11", expect.any(Number), expect.any(Number));
    });
    expect(fillText).toHaveBeenCalledWith(
      t.heading,
      expect.any(Number),
      expect.any(Number),
      expect.any(Number),
    );
  });

  it("downloads the image as a PNG file", async () => {
    const user = userEvent.setup();
    render(<ShareImage rows={ROWS} t={t} />);
    expect(screen.queryByRole("button", { name: t.share })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: t.download }));
    await waitFor(() => {
      expect(click).toHaveBeenCalledOnce();
    });
    expect(createObjectURL).toHaveBeenCalledWith(expect.any(Blob));
  });

  it("shares the image where the browser can share files", async () => {
    const share = vi.fn(() => Promise.reject(new DOMException("closed", "AbortError")));
    Object.assign(navigator, { canShare: () => true, share });
    const user = userEvent.setup();
    render(<ShareImage rows={ROWS} t={t} />);
    await user.click(screen.getByRole("button", { name: t.share }));
    await waitFor(() => {
      expect(share).toHaveBeenCalledWith({ files: [expect.any(File)] });
    });
    expect(click).not.toHaveBeenCalled();
  });

  it("downloads instead when the browser cannot share this file", async () => {
    Object.assign(navigator, { canShare: () => false, share: vi.fn() });
    const user = userEvent.setup();
    render(<ShareImage rows={ROWS} t={t} />);
    await user.click(screen.getByRole("button", { name: t.share }));
    await waitFor(() => {
      expect(click).toHaveBeenCalledOnce();
    });
  });
});
