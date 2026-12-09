import React, { useRef, useState } from 'react';
import { Loader2, Trash2, UploadCloud } from 'lucide-react';
import type { GitHubConfig } from '../../types/portfolio';
import { uploadImageAssetToGitHub } from '../../services/githubApi';
import { processImageForUpload } from '../../utils/imageProcessor';
import { MediaFrame } from '../../components/common/MediaFrame';

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (nextPath: string) => void;
  githubConfig: GitHubConfig;
  token: string | null;
  prefix?: string;
  helperText?: string;
}

export function ImageUploader({
  label,
  value,
  onChange,
  githubConfig,
  token,
  prefix = 'media',
  helperText,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusNote, setStatusNote] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleFiles = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setError('');
    setStatusNote('');

    if (!token) {
      setError(
        'Connect a GitHub Personal Access Token to upload compressed WebP images to public/uploads/. You can still enter an existing asset path below.'
      );
      return;
    }

    setUploading(true);
    try {
      const processed = await processImageForUpload(file, prefix);
      const uploaded = await uploadImageAssetToGitHub(githubConfig, token, {
        filename: processed.filename,
        base64Data: processed.base64Data,
      });
      onChange(uploaded.publicRelativePath);
      const kb = Math.round(processed.sizeBytes / 1024);
      setStatusNote(
        `Uploaded ${uploaded.publicRelativePath} (${processed.width}×${processed.height}, ${kb} KB WebP)`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A69A92]">
          {label}
        </label>
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setStatusNote('');
            }}
            className="inline-flex items-center gap-1 text-xs text-[#A69A92] hover:text-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        {/* Preview */}
        <div className="sm:col-span-4 overflow-hidden border border-white/[0.1] bg-[#090807]">
          <MediaFrame
            src={value}
            alt={label}
            title={value ? 'Uploaded Asset' : 'No Image Set'}
            aspectClass="aspect-[4/3]"
          />
        </div>

        {/* Dropzone + Path input */}
        <div className="sm:col-span-8 flex flex-col justify-between gap-3">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              void handleFiles(e.dataTransfer.files);
            }}
            className={`flex flex-col items-center justify-center border border-dashed p-4 text-center transition-colors ${
              dragging
                ? 'border-[#FF6B24] bg-[#FF6B24]/10'
                : 'border-white/[0.18] bg-[#090807]/60 hover:border-[#FF6B24]/50'
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="hidden"
              onChange={(e) => void handleFiles(e.target.files)}
            />
            {uploading ? (
              <div className="flex items-center gap-2 text-xs text-[#FF6B24]">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Compressing &amp; uploading to GitHub...</span>
              </div>
            ) : (
              <>
                <UploadCloud className="h-5 w-5 text-[#FF6B24]" />
                <p className="mt-1.5 text-xs text-[#F8F4F0]">
                  Drag &amp; drop an image or{' '}
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="font-semibold text-[#FF6B24] underline underline-offset-2"
                  >
                    browse file
                  </button>
                </p>
                <p className="mt-1 text-[11px] text-[#A69A92]">
                  Auto-resized &amp; compressed to WebP (&le; 1 MB) in browser
                </p>
              </>
            )}
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="uploads/example.webp or https://..."
            aria-label={`${label} path`}
            className="w-full border border-white/[0.12] bg-[#090807] px-3 py-2 text-xs text-[#F8F4F0] placeholder-[#A69A92]/50 focus:border-[#FF6B24] focus:outline-none"
          />
        </div>
      </div>

      {helperText && <p className="text-xs text-[#A69A92]">{helperText}</p>}
      {statusNote && <p className="text-xs text-emerald-400">{statusNote}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
