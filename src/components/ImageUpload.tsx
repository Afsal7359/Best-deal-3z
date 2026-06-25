"use client";

import { useState } from "react";

// Reusable Cloudinary uploader. Uses an UNSIGNED upload preset, so the browser
// can upload directly with only the public cloud name + preset (no secret).
//
// Set these in .env.local:
//   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
//   NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your-unsigned-preset
//
// `multiple` controls whether it appends to a list or replaces a single URL.
export default function ImageUpload({
  value,
  onChange,
  multiple = false,
  label = "Upload image",
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  multiple?: boolean;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
  const configured = Boolean(cloud && preset);

  async function uploadOne(file: File): Promise<string> {
    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", preset!);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, {
      method: "POST",
      body: form,
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json?.error?.message || "Upload failed");
    return json.secure_url as string;
  }

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError("");
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        urls.push(await uploadOne(file));
      }
      onChange(multiple ? [...value, ...urls] : [urls[urls.length - 1]]);
    } catch (e: any) {
      setError(e.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  function removeAt(i: number) {
    onChange(value.filter((_, idx) => idx !== i));
  }

  return (
    <div>
      {/* Thumbnails */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {value.map((url, i) => (
            <div key={i} className="relative h-20 w-20 rounded-lg overflow-hidden border bg-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeAt(i)}
                aria-label="Remove image"
                className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-black/70 text-white text-xs leading-none"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {configured ? (
        <label className="inline-flex items-center gap-2 cursor-pointer bg-soft border-2 border-dashed border-ink/20 rounded-xl px-4 py-2.5 text-sm font-bold hover:border-ink/40">
          {uploading ? "Uploading…" : `📷 ${label}`}
          <input
            type="file"
            accept="image/*"
            multiple={multiple}
            className="hidden"
            disabled={uploading}
            onChange={(e) => handleFiles(e.target.files)}
          />
        </label>
      ) : (
        <p className="text-xs text-amber-600 font-semibold">
          Cloudinary not configured — set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and
          NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET in .env.local to enable uploads.
          You can still paste image URLs manually below.
        </p>
      )}

      {error && <p className="text-red-600 text-xs font-semibold mt-1">{error}</p>}
    </div>
  );
}
