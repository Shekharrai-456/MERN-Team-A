"use client";

import { useState } from "react";

const steps = ["Business Info", "Documents", "Review"];

const initialBusinessInfo = {
  businessName: "",
  ownerName: "",
  email: "",
  phone: "",
  address: "",
};

const initialDocuments = {
  identityDocument: null,
  businessDocument: null,
};

function Field({ label, name, value, onChange, ...inputProps }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-[#28221E]"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-[#D7CDC1] bg-white px-3 py-2.5 text-sm text-[#28221E] outline-none transition focus:border-[#4B3428] focus:ring-2 focus:ring-[#4B3428]/15"
        {...inputProps}
      />
    </div>
  );
}

function DocumentField({ label, name, file, onChange, required = false }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-[#28221E]"
      >
        {label}
        {required && <span className="ml-1 text-red-700">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type="file"
        accept="image/*"
        required={required && !file}
        onChange={onChange}
        className="block w-full cursor-pointer rounded-lg border border-[#D7CDC1] bg-white text-sm text-[#71665E] file:mr-4 file:border-0 file:bg-[#F6F2EC] file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-[#4B3428] hover:file:bg-[#EEE5DA]"
      />
      <p className="mt-2 text-xs text-[#71665E]">
        {file ? `Selected: ${file.name}` : "Choose an image file from your device."}
      </p>
    </div>
  );
}

export default function SellerRegisterPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [businessInfo, setBusinessInfo] = useState(initialBusinessInfo);
  const [documents, setDocuments] = useState(initialDocuments);
  const [isComplete, setIsComplete] = useState(false);

  const progress = ((activeStep + 1) / steps.length) * 100;

  const updateBusinessInfo = (event) => {
    const { name, value } = event.target;
    setBusinessInfo((current) => ({ ...current, [name]: value }));
  };

  const updateDocument = (event) => {
    const { name, files } = event.target;
    setDocuments((current) => ({
      ...current,
      [name]: files?.[0] || null,
    }));
  };

  const goToNextStep = (event) => {
    if (event.currentTarget.form?.reportValidity()) {
      setActiveStep((current) => Math.min(current + 1, steps.length - 1));
    }
  };

  const submitApplication = () => {
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F6F2EC] px-4 py-10">
        <section className="w-full max-w-xl rounded-2xl border border-[#D7CDC1] bg-[#FFFDFA] p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-800">
            ✓
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#71665E]">
            Seller registration
          </p>
          <h1 className="text-3xl font-bold text-[#28221E]">
            Application complete
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#71665E]">
            Thanks, {businessInfo.ownerName}. This demo submission is complete.
            Your information has not been sent to an API yet.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F2EC] px-4 py-8 sm:px-6 sm:py-12">
      <section className="mx-auto w-full max-w-3xl rounded-2xl border border-[#D7CDC1] bg-[#FFFDFA] p-5 shadow-sm sm:p-8">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#71665E]">
            Become a seller
          </p>
          <h1 className="text-3xl font-bold text-[#28221E]">
            Seller registration
          </h1>
          <p className="mt-2 text-sm text-[#71665E]">
            Add your business details and documents to get started.
          </p>
        </header>

        <nav aria-label="Registration steps" className="mb-8">
          <div
            role="progressbar"
            aria-label="Registration progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-valuetext={`Step ${activeStep + 1} of ${steps.length}`}
            className="mb-5 h-2 overflow-hidden rounded-full bg-[#E9E1D8]"
          >
            <div
              className="h-full rounded-full bg-[#4B3428] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <ol className="grid grid-cols-3 gap-2">
            {steps.map((step, index) => (
              <li
                key={step}
                aria-current={index === activeStep ? "step" : undefined}
                className={`text-center text-xs font-medium sm:text-sm ${
                  index <= activeStep ? "text-[#4B3428]" : "text-[#8D8178]"
                }`}
              >
                <span
                  className={`mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border text-sm ${
                    index <= activeStep
                      ? "border-[#4B3428] bg-[#4B3428] text-white"
                      : "border-[#D7CDC1] bg-white text-[#71665E]"
                  }`}
                >
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </nav>

        <form onSubmit={submitApplication}>
          {activeStep === 0 && (
            <section aria-labelledby="business-info-heading">
              <h2
                id="business-info-heading"
                className="mb-5 text-xl font-semibold text-[#28221E]"
              >
                Business information
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Business or shop name"
                  name="businessName"
                  value={businessInfo.businessName}
                  onChange={updateBusinessInfo}
                  autoComplete="organization"
                  required
                />
                <Field
                  label="Owner's full name"
                  name="ownerName"
                  value={businessInfo.ownerName}
                  onChange={updateBusinessInfo}
                  autoComplete="name"
                  required
                />
                <Field
                  label="Email address"
                  name="email"
                  type="email"
                  value={businessInfo.email}
                  onChange={updateBusinessInfo}
                  autoComplete="email"
                  required
                />
                <Field
                  label="Phone number"
                  name="phone"
                  type="tel"
                  value={businessInfo.phone}
                  onChange={updateBusinessInfo}
                  autoComplete="tel"
                  required
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Business address"
                    name="address"
                    value={businessInfo.address}
                    onChange={updateBusinessInfo}
                    autoComplete="street-address"
                    required
                  />
                </div>
              </div>
            </section>
          )}

          {activeStep === 1 && (
            <section aria-labelledby="documents-heading">
              <h2
                id="documents-heading"
                className="mb-2 text-xl font-semibold text-[#28221E]"
              >
                Documents
              </h2>
              <p className="mb-6 text-sm leading-6 text-[#71665E]">
                Upload clear images. An identity document is required; business
                registration proof is optional.
              </p>
              <div className="grid gap-6">
                <DocumentField
                  label="Owner identity document"
                  name="identityDocument"
                  file={documents.identityDocument}
                  onChange={updateDocument}
                  required
                />
                <DocumentField
                  label="Business registration document"
                  name="businessDocument"
                  file={documents.businessDocument}
                  onChange={updateDocument}
                />
              </div>
            </section>
          )}

          {activeStep === 2 && (
            <section aria-labelledby="review-heading">
              <h2
                id="review-heading"
                className="mb-5 text-xl font-semibold text-[#28221E]"
              >
                Review your information
              </h2>
              <dl className="divide-y divide-[#E9E1D8] rounded-xl border border-[#E9E1D8]">
                {[
                  ["Business name", businessInfo.businessName],
                  ["Owner", businessInfo.ownerName],
                  ["Email", businessInfo.email],
                  ["Phone", businessInfo.phone],
                  ["Business address", businessInfo.address],
                  [
                    "Identity document",
                    documents.identityDocument?.name || "Not selected",
                  ],
                  [
                    "Business document",
                    documents.businessDocument?.name || "Not provided",
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_2fr] sm:gap-4"
                  >
                    <dt className="text-sm font-medium text-[#71665E]">
                      {label}
                    </dt>
                    <dd className="break-words text-sm text-[#28221E]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-5 text-[#71665E]">
                Bank details are not requested in this registration form.
              </p>
            </section>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#E9E1D8] pt-5 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={() => setActiveStep((current) => Math.max(current - 1, 0))}
              disabled={activeStep === 0}
              className="rounded-lg border border-[#D7CDC1] px-5 py-2.5 text-sm font-semibold text-[#4B3428] transition hover:bg-[#F6F2EC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Back
            </button>
            {activeStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={goToNextStep}
                className="rounded-lg bg-[#4B3428] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#39271F]"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={submitApplication}
                className="rounded-lg bg-[#4B3428] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#39271F]"
              >
                Submit application
              </button>
            )}
          </div>
        </form>
      </section>
    </main>
  );
}
