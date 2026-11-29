import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ShareLink } from "./ShareLink";

afterEach(() => {
  Reflect.deleteProperty(navigator, "share");
});

const renderLink = () =>
  render(<ShareLink title="Số 7" label="Chia sẻ trang này" copied="Đã chép đường dẫn." />);

describe("ShareLink", () => {
  it("opens the share sheet with the page address", async () => {
    const share = vi.fn(() => Promise.reject(new DOMException("closed", "AbortError")));
    Object.assign(navigator, { share });
    const user = userEvent.setup();
    renderLink();
    await user.click(screen.getByRole("button", { name: "Chia sẻ trang này" }));
    expect(share).toHaveBeenCalledWith({ title: "Số 7", url: window.location.href });
    expect(screen.getByRole("status")).toHaveTextContent("");
  });

  it("copies the address where the browser cannot share", async () => {
    const user = userEvent.setup();
    renderLink();
    await user.click(screen.getByRole("button", { name: "Chia sẻ trang này" }));
    await expect(navigator.clipboard.readText()).resolves.toBe(window.location.href);
    expect(screen.getByRole("status")).toHaveTextContent("Đã chép đường dẫn.");
  });
});
