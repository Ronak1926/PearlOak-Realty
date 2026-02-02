import React from "react";

type Props = {
  isEdit: boolean;
  requiredImages: number;
  images: File[];
  onFiles: React.ChangeEventHandler<HTMLInputElement>;
  error: string | null;
};

const ImagesSection: React.FC<Props> = ({
  isEdit,
  requiredImages,
  images,
  onFiles,
  error,
}) => {
  return (
    <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-semibold text-lg">Property Images</h2>
      </div>

      <div className="space-y-3">
        <label
          htmlFor="Images"
          className="block text-sm text-pearl-subtle font-medium"
        >
          Upload Images ({images.length}/{requiredImages} required)
        </label>
        <input
          id="Images"
          type="file"
          multiple
          accept="image/*"
          onChange={onFiles}
          className="block w-full text-sm text-pearl-subtle file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:bg-pearl-primary file:text-pearl-bg file:font-medium file:hover:bg-pearl-primaryHover file:transition-colors cursor-pointer"
        />

        {isEdit && (
          <p className="text-xs text-pearl-subtle">
            While editing, existing images are preserved unless you upload new ones.
          </p>
        )}

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImagesSection;
