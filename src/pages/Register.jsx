import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../components/ui/Toast";
import StepIndicator from "../components/register/StepIndicator";
import Step1Identity from "../components/register/Step1Identity";
import Step2Demographics from "../components/register/Step2Demographics";
import Step3Skills from "../components/register/Step3Skills";
import Step4Verification from "../components/register/Step4Verification";
import { ArrowLeft, ArrowRight, Send, CheckCircle2, Loader2 } from "lucide-react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function Register() {
  const { t } = useLanguage();
  const toast = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1
    name: "", phone: "", email: "", photo: null, photoPreview: null, photoBase64: null,
    // Step 2
    address: "", languages: [], religion: "", caste: "", age: "", location: null,
    // Step 3
    skills: [], speciality: "", monthlyRate: "",
    // Step 4
    idFile: null, idFileName: null,
  });

  const updateFormData = (newData) => setFormData((prev) => ({ ...prev, ...newData }));

  // ─── Submit registration to Firestore (no Storage needed) ───
  const handleSubmit = async () => {
    if (submitting) return;

    // Basic validation
    if (!formData.name.trim()) {
      toast.error("Please enter your full name.");
      setCurrentStep(1);
      return;
    }
    if (!formData.phone.trim()) {
      toast.error("Please enter your phone number.");
      setCurrentStep(1);
      return;
    }

    setSubmitting(true);

    try {
      // Use the Base64 Data URL string directly as the imageUrl
      const imageUrl = formData.photoBase64 || null;

      // Use stored GPS coordinates if provided; null = no location captured
      const finalLocation = formData.location || null;

      // Write profile document to Firestore
      const profileData = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        imageUrl,
        residentAddress: formData.address.trim(),
        location: finalLocation,
        languages: formData.languages,
        religion: formData.religion.trim(),
        caste: formData.caste.trim(),
        skills: formData.skills,
        speciality: formData.speciality,
        age: formData.age ? parseInt(formData.age, 10) : null,
        monthlyRate: formData.monthlyRate ? parseInt(formData.monthlyRate, 10) : 0,
        idFileName: formData.idFileName || null,  // track if ID doc was uploaded
        // Auto-appended metadata
        isVerified: false,
        status: "pending",
        averageRating: 0,
        totalReviews: 0,
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "profiles"), profileData);

      toast.success("Registration submitted successfully!");
      setSubmitted(true);
    } catch (err) {
      console.error("Registration error:", err);
      toast.error("Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="animate-scale-in max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-success to-emerald-600 shadow-lg">
            <CheckCircle2 className="h-10 w-10 text-white" />
          </div>
          <h2 className="font-display text-2xl font-bold text-surface-800">{t("reg_success")}</h2>
          <p className="mt-3 text-surface-500">{t("reg_success_sub")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-surface-800 sm:text-4xl">{t("reg_title")}</h1>
        <p className="mt-3 text-surface-500">{t("reg_subtitle")}</p>
      </div>

      {/* Step Indicator */}
      <div className="mb-10">
        <StepIndicator currentStep={currentStep} t={t} />
      </div>

      {/* Step Content */}
      <div className="rounded-2xl border border-surface-200 bg-white p-6 shadow-card sm:p-8">
        {currentStep === 1 && <Step1Identity data={formData} onChange={updateFormData} t={t} />}
        {currentStep === 2 && <Step2Demographics data={formData} onChange={updateFormData} t={t} />}
        {currentStep === 3 && <Step3Skills data={formData} onChange={updateFormData} t={t} />}
        {currentStep === 4 && <Step4Verification data={formData} onChange={updateFormData} t={t} />}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between border-t border-surface-100 pt-6">
          {currentStep > 1 ? (
            <button
              onClick={() => setCurrentStep((s) => s - 1)}
              disabled={submitting}
              className="flex items-center gap-2 rounded-xl border border-surface-200 px-5 py-2.5 text-sm font-medium text-surface-600 transition-all hover:bg-surface-50 disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" />
              {t("reg_prev")}
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep((s) => s + 1)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              {t("reg_next")}
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-success to-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {t("reg_submit")}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
