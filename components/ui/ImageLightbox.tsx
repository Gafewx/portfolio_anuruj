"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { XIcon, ArrowsOutIcon } from "@phosphor-icons/react";

type Props = {
  src: string;
  alt: string;
  open: boolean;
  onClose: () => void;
};

export function ImageLightbox({ src, alt, open, onClose }: Props) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-zinc-950/95 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal
          aria-label={alt}
        >
          <motion.img
            src={src}
            alt={alt}
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.88, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Close button */}
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.05 }}
            onClick={onClose}
            aria-label="Close image"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800/90 text-zinc-300 backdrop-blur-sm transition-colors hover:bg-zinc-700 hover:text-zinc-100"
          >
            <XIcon size={18} weight="bold" />
          </motion.button>

          {/* ESC hint */}
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.1 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-zinc-600 select-none"
          >
            Press ESC or click anywhere to close
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function LightboxTrigger({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="View full image"
      className="group relative block w-full cursor-zoom-in"
    >
      {children}
      <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950/70 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
        <ArrowsOutIcon size={14} weight="bold" className="text-zinc-100" />
      </span>
    </button>
  );
}
