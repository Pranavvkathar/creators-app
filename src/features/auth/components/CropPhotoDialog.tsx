"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ImageIcon } from "@/components/ui/Icons";

const OUTPUT = 320;

/** "Crop Photo (After Upload)" and the "Upload failed" fallback. */
export function CropPhotoDialog({
  src,
  onCancel,
  onSave,
}: {
  src: string;
  onCancel: () => void;
  onSave: (dataUrl: string) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal?.();
  }, []);

  function save() {
    if (typeof navigator !== "undefined" && !navigator.onLine) return setFailed(true);
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = OUTPUT;
      const side = Math.min(img.width, img.height) / zoom;
      const ctx = canvas.getContext("2d");
      if (!ctx) return setFailed(true);
      ctx.drawImage(
        img,
        (img.width - side) / 2,
        (img.height - side) / 2,
        side,
        side,
        0,
        0,
        OUTPUT,
        OUTPUT,
      );
      onSave(canvas.toDataURL("image/jpeg", 0.9));
    };
    img.onerror = () => setFailed(true);
    img.src = src;
  }

  return (
    <dialog
      ref={dialog}
      onCancel={onCancel}
      aria-labelledby="crop-title"
      className="m-auto w-[min(92vw,360px)] rounded-2xl bg-white p-6 shadow-card backdrop:bg-black/20"
    >
      <h2 id="crop-title" className="text-center text-base font-semibold text-heading">
        {failed ? "Upload failed" : "Crop your photo"}
      </h2>
      <p className="mt-1 text-center text-sm text-body">
        {failed
          ? "Something went wrong. Check your connection and try again."
          : "For best results, use a PNG or JPG image at least 320 × 320px."}
      </p>
      <div className="relative mt-4 aspect-square overflow-hidden rounded-lg bg-chip">
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-xs text-muted">
            <ImageIcon width={28} height={28} />
            Upload failed
          </div>
        ) : (
          <>
            <Image
              src={src}
              alt="Photo to crop"
              fill
              unoptimized
              className="object-cover"
              style={{ transform: `scale(${zoom})` }}
            />
            <div
              aria-hidden
              className="absolute inset-[12%] rounded-full border-2 border-white shadow-[0_0_0_999px_rgb(0_0_0/0.35)]"
            />
          </>
        )}
      </div>
      {!failed && (
        <label className="mt-4 flex items-center gap-3 text-muted">
          <ImageIcon width={12} height={12} />
          <span className="sr-only">Zoom</span>
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="flex-1 accent-ink"
          />
          <ImageIcon width={16} height={16} />
        </label>
      )}
      <div className="mt-5 flex gap-3">
        <Button variant="secondary" className="border-0 bg-transparent" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={failed ? () => setFailed(false) : save}>
          {failed ? "Try Again" : "Save Photo"}
        </Button>
      </div>
    </dialog>
  );
}
