import { useCallback, useRef, useState } from "react";

interface ImageUploaderProps {
  onFilesSelected: (files: File[]) => void;
  disabled: boolean;
}

export default function ImageUploader({ onFilesSelected, disabled }: ImageUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const imageFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
      if (imageFiles.length === 0) return;
      onFilesSelected(imageFiles);
    },
    [onFilesSelected],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      if (!disabled) handleFiles(e.dataTransfer.files);
    },
    [disabled, handleFiles],
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      className={`
        border-3 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200
        ${disabled
          ? "border-gray-300 bg-gray-50 text-gray-400 cursor-not-allowed"
          : isDragOver
            ? "border-amber-400 bg-amber-50 scale-[1.02]"
            : "border-gray-300 bg-white hover:border-amber-400 hover:bg-amber-50/50"
        }
      `}
    >
      <div className="text-5xl mb-3">{disabled ? "✅" : "📸"}</div>
      <p className="text-lg font-semibold text-gray-700">
        {disabled ? "All 16 foods added!" : "Drop food images here"}
      </p>
      <p className="text-sm text-gray-500 mt-1">
        {disabled ? "Remove a food to add a different one" : "or click to browse"}
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
        disabled={disabled}
      />
    </div>
  );
}
