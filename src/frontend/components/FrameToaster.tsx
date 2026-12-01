import type { CSSProperties } from "react";
import { Toaster } from "sonner";
import { fileManagerApp } from "../api/client";

function inFrame(): boolean {
  try {
    return !!fileManagerApp().frame;
  } catch {
    return false;
  }
}

/**
 * The shell only draws plain text toasts for a plugin page. Ones with an id,
 * progress or custom content, like transfer progress and its errors, stay in
 * this page, which has no Toaster of its own (#63).
 */
export function FrameToaster() {
  if (!inFrame()) return null;
  const dark = document.documentElement.classList.contains("dark");
  return (
    <Toaster
      position="bottom-right"
      theme={dark ? "dark" : "light"}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-card group-[.toaster]:text-card-foreground group-[.toaster]:border-border group-[.toaster]:rounded-none! group-[.toaster]:shadow-lg group-[.toaster]:font-mono",
          description: "group-[.toast]:text-muted-foreground",
          error:
            "group-[.toast]:!text-destructive group-[.toast]:!border-destructive/30",
        },
      }}
      style={
        {
          "--radius": "0px",
          "--normal-bg": "var(--card)",
          "--normal-border": "var(--border)",
          "--normal-text": "var(--card-foreground)",
          "--error-bg": "var(--card)",
          "--error-border": "var(--border)",
          "--error-text": "var(--destructive)",
        } as CSSProperties
      }
    />
  );
}
