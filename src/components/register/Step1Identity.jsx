import { useState, useRef } from "react";
import { Upload, User, Phone, Mail, X, Image } from "lucide-react";

// Compress image to max 300×300px at 75% JPEG quality using Canvas API
function compressImage(file) {
  return new Promise((resolve) => {
    const MAX_DIM = 300;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        let { width, height } = img;
        // Scale down proportionally
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) { height = Math.round((height * MAX_DIM) / width); width = MAX_DIM; }
          else { width = Math.round((width * MAX_DIM) / height); height = MAX_DIM; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function Step1Identity({ data, onChange, t }) {
  const [dragOver, setDragOver] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(data.photoPreview || null);
  const fileInputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const compressed = await compressImage(file);
    setPhotoPreview(compressed);
    onChange({ ...data, photo: file, photoPreview: compressed, photoBase64: compressed });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const removePhoto = () => {
    setPhotoPreview(null);
    onChange({ ...data, photo: null, photoPreview: null, photoBase64: null });
  };

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* Photo Upload */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-surface-700">
          <Image className="mr-1 inline h-4 w-4 text-primary-500" />
          {t("reg_photo")}
        </label>

        {photoPreview ? (
          <div className="relative inline-block">
            <img
              src={photoPreview}
              alt="Profile preview"
              className="h-32 w-32 rounded-2xl object-cover shadow-card"
            />
            <button
              onClick={removePhoto}
              className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-danger text-white shadow-md transition-transform hover:scale-110"
              aria-label="Remove photo"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
              dragOver
                ? "border-primary-400 bg-primary-50 shadow-glow"
                : "border-surface-300 bg-surface-50 hover:border-primary-300 hover:bg-primary-50/50"
            }`}
          >
            <Upload className={`h-10 w-10 transition-colors ${dragOver ? "text-primary-500" : "text-surface-400"}`} />
            <p className="text-sm text-surface-500">{t("reg_photo_hint")}</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>
        )}
      </div>

      {/* Name */}
      <div>
        <label htmlFor="reg-name" className="mb-1.5 block text-sm font-semibold text-surface-700">
          <User className="mr-1 inline h-4 w-4 text-primary-500" />
          {t("reg_name")}
        </label>
        <input
          id="reg-name"
          type="text"
          value={data.name || ""}
          onChange={(e) => onChange({ ...data, name: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          placeholder="e.g. Sunita Devi"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="reg-phone" className="mb-1.5 block text-sm font-semibold text-surface-700">
          <Phone className="mr-1 inline h-4 w-4 text-primary-500" />
          {t("reg_phone")}
        </label>
        <input
          id="reg-phone"
          type="tel"
          value={data.phone || ""}
          onChange={(e) => onChange({ ...data, phone: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          placeholder="+91 98765 43210"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="reg-email" className="mb-1.5 block text-sm font-semibold text-surface-700">
          <Mail className="mr-1 inline h-4 w-4 text-primary-500" />
          {t("reg_email")}
        </label>
        <input
          id="reg-email"
          type="email"
          value={data.email || ""}
          onChange={(e) => onChange({ ...data, email: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          placeholder="sunita@email.com"
        />
      </div>
    </div>
  );
}
