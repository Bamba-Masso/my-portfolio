"use client";

import { Toaster as Sonner } from "sonner";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";

// Toaster aux couleurs du portfolio (fond sombre, accent vert).
function Toaster(props) {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      icons={{
        success: <CheckCircle2 size={18} className="text-accent-green" />,
        error: <TriangleAlert size={18} className="text-red-400" />,
        loading: <Loader2 size={18} className="animate-spin text-accent-green" />,
      }}
      style={{
        "--normal-bg": "#1a1a1a",
        "--normal-text": "#ffffff",
        "--normal-border": "rgb(255 255 255 / 0.1)",
        "--border-radius": "0px",
      }}
      toastOptions={{
        classNames: {
          toast: "font-sans !gap-3 !p-4",
          title: "!text-sm !font-medium",
          description: "!text-xs !text-white/55",
          success: "!border-l-4 !border-l-accent-green",
          error: "!border-l-4 !border-l-red-400",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
