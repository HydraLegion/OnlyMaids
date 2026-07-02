import { useState, useRef } from "react";
import { Upload, FileCheck, ShieldCheck, Lock, X } from "lucide-react";

export default function Step4Verification({ data, onChange, t }) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState(data.idFileName || null);
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (file) {
      setFileName(file.name);
      onChange({ ...data, idFile: file, idFileName: file.name });
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const removeFile = () => {
    setFileName(null);
    onChange({ ...data, idFile: null, idFileName: null });
  };

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* Trust Info */}
      <div className="rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary-600" />
          <div>
            <h4 className="font-display text-sm font-bold text-primary-800">Why verification matters</h4>
            <p className="mt-1 text-xs leading-relaxed text-primary-700/70">
              Verified professionals receive a trust badge, appear higher in search results, and earn up to 40% more bookings.
              Your documents are encrypted and handled with the highest security standards.
            </p>
          </div>
        </div>
      </div>

      {/* ID Upload */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-surface-700">
          {t("reg_id_upload")}
        </label>

        {fileName ? (
          <div className="flex items-center gap-3 rounded-2xl border border-success/30 bg-success/5 p-4">
            <FileCheck className="h-8 w-8 text-success" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-surface-800">{fileName}</p>
              <p className="text-xs text-success">File uploaded successfully</p>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="flex h-7 w-7 items-center justify-center rounded-full text-surface-400 hover:bg-surface-100 hover:text-danger transition-colors"
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 ${
              dragOver
                ? "border-primary-400 bg-primary-50 shadow-glow"
                : "border-surface-300 bg-surface-50 hover:border-primary-300 hover:bg-primary-50/50"
            }`}
          >
            <Upload className={`h-10 w-10 ${dragOver ? "text-primary-500" : "text-surface-400"}`} />
            <div>
              <p className="text-sm font-medium text-surface-600">
                Drag & drop your Aadhaar or Government ID
              </p>
              <p className="mt-1 text-xs text-surface-400">Supports PDF, JPG, PNG (max 5MB)</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>
        )}
      </div>

      {/* Security Note */}
      <div className="flex items-center gap-2 rounded-xl bg-surface-50 px-4 py-3 text-xs text-surface-500">
        <Lock className="h-4 w-4 shrink-0 text-surface-400" />
        <span>{t("reg_id_hint")}</span>
      </div>

      {/* Trust Badge Preview */}
      {fileName && (
        <div className="animate-scale-in rounded-2xl border border-primary-200 bg-white p-5 text-center shadow-card">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg">
            <ShieldCheck className="h-8 w-8 text-white" />
          </div>
          <h4 className="font-display text-lg font-bold text-surface-800">Trust Badge Preview</h4>
          <p className="mt-1 text-sm text-surface-500">
            After verification, this badge will appear on your profile
          </p>
        </div>
      )}
    </div>
  );
}
