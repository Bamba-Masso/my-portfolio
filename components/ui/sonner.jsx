"use client";

import { Toaster as Sonner } from "sonner";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";

// Toaster aux couleurs du portfolio (fond clair, accent sauge & rose).
function Toaster(props) {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      icons={{
        success: <CheckCircle2 size={18} className="text-accent-green" />,
        error: <TriangleAlert size={18} className="text-accent-rose-dark" />,
        loading: <Loader2 size={18} className="animate-spin text-accent-green" />,
      }}
      style={{
        "--normal-bg": "#ffffff",
        "--normal-text": "#252a22",
        "--normal-border": "rgb(37 42 34 / 0.1)",
        "--border-radius": "0px",
      }}
      toastOptions={{
        classNames: {
          toast: "font-sans !gap-3 !p-4 shadow-md",
          title: "!text-sm !font-medium",
          description: "!text-xs !text-ink-muted",
          success: "!border-l-4 !border-l-accent-green",
          error: "!border-l-4 !border-l-accent-rose",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
