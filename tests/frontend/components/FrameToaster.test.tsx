import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { toast } from "sonner";
import { setFileManagerApp } from "../../../src/frontend/api/client";
import { FrameToaster } from "../../../src/frontend/components/FrameToaster";

afterEach(() => {
  cleanup();
  toast.dismiss();
  setFileManagerApp(null);
});

describe("FrameToaster (#63)", () => {
  it("draws a transfer error toast that keeps its progress toast id", async () => {
    setFileManagerApp({ frame: { role: "view", available: true } } as never);
    render(<FrameToaster />);
    act(() => {
      const id = toast.loading("Copying");
      toast.error("Transfer failed: permission denied", { id });
    });
    expect(
      await screen.findByText("Transfer failed: permission denied"),
    ).toBeTruthy();
  });

  it("draws nothing outside a frame, where the shell's Toaster shows toasts", () => {
    setFileManagerApp({} as never);
    const { container } = render(<FrameToaster />);
    expect(container.innerHTML).toBe("");
  });
});
