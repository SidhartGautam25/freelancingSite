"use client";

import React, { useState, useEffect } from "react";
import { useInquiryModal } from "@/app/context/InquiryModalContext";
import { submitLeadInquiry } from "@/lib/api";

const availablePackages = [
  {
    id: "web-starter",
    name: "Starter Business",
    category: "Web Development",
    priceInr: 8000,
  },
  {
    id: "web-growth",
    name: "Growth Business",
    category: "Web Development",
    priceInr: 10000,
  },
  {
    id: "web-pro",
    name: "Pro Business",
    category: "Web Development",
    priceInr: 12000,
  },
  {
    id: "web-adv-pro",
    name: "Advanced Pro",
    category: "Web Development",
    priceInr: 15000,
  },
  {
    id: "ecom-starter",
    name: "E-Commerce Storefront",
    category: "E-Commerce",
    priceInr: 25000,
  },
  {
    id: "app-android",
    name: "Android App",
    category: "Mobile App Development",
    priceInr: 25000,
  },
  {
    id: "app-ios",
    name: "iOS App",
    category: "Mobile App Development",
    priceInr: 30000,
  },
  {
    id: "custom-software",
    name: "Custom Enterprise Software",
    category: "Custom Software",
    priceInr: null,
  },
];

export default function InquiryModal() {
  const { isOpen, closeInquiryModal, selectedPackage, sourceComponent } =
    useInquiryModal();

  if (!isOpen) return null;

  const modalKey = `${selectedPackage?.id || "none"}`;

  return (
    <InquiryModalBody
      key={modalKey}
      closeInquiryModal={closeInquiryModal}
      selectedPackage={selectedPackage}
      sourceComponent={sourceComponent}
    />
  );
}

interface InquiryModalBodyProps {
  closeInquiryModal: () => void;
  selectedPackage: ReturnType<typeof useInquiryModal>["selectedPackage"];
  sourceComponent: string | undefined;
}

function InquiryModalBody({
  closeInquiryModal,
  selectedPackage,
  sourceComponent,
}: InquiryModalBodyProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [packageChoice, setPackageChoice] = useState<string>(
    selectedPackage?.id || "none",
  );
  const [projectDetails, setProjectDetails] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    message: string;
    leadId: string;
  } | null>(null);

  const packageOptions = React.useMemo(() => {
    if (
      selectedPackage?.id &&
      !availablePackages.some((p) => p.id === selectedPackage.id)
    ) {
      return [
        ...availablePackages,
        {
          id: selectedPackage.id,
          name: selectedPackage.name,
          category: selectedPackage.category || "Specialized Service",
          priceInr: selectedPackage.priceInr ?? null,
        },
      ];
    }
    return availablePackages;
  }, [selectedPackage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) {
        closeInquiryModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [loading, closeInquiryModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!email.trim() && !phone.trim()) {
      setErrorMessage(
        "Please provide either an email address or a phone number so we can reach you.",
      );
      return;
    }

    setLoading(true);

    let packagePayload:
      | {
          id: string;
          name: string;
          category?: string;
          priceInr?: number | null;
        }
      | undefined = undefined;

    if (packageChoice !== "none") {
      const found = packageOptions.find((p) => p.id === packageChoice);
      if (found) {
        packagePayload = {
          id: found.id,
          name: found.name,
          category: found.category,
          priceInr: found.priceInr,
        };
      } else if (selectedPackage) {
        packagePayload = selectedPackage;
      }
    }

    const payload = {
      name: name.trim(),
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      company: company.trim() || undefined,
      selectedPackage: packagePayload,
      projectDetails: projectDetails.trim() || undefined,
      sourceUrl:
        typeof window !== "undefined" ? window.location.href : undefined,
      sourceComponent,
    };

    const res = await submitLeadInquiry(payload);

    setLoading(false);

    if (res.success) {
      setSuccessData({
        message: res.message,
        leadId: res.data.leadId,
      });
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setProjectDetails("");
    } else {
      setErrorMessage(
        res.details && res.details.length > 0
          ? res.details.join(", ")
          : res.error,
      );
    }
  };

  const inputClass =
    "w-full bg-[var(--bg-canvas)] border-2 border-[var(--border-ink)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111827]/60 backdrop-blur-xs transition-opacity"
        onClick={() => !loading && closeInquiryModal()}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-xl brutal-surface rounded-2xl p-6 sm:p-8 z-10 overflow-hidden my-auto bg-[var(--bg-surface)]">
        {/* Close Button */}
        <button
          type="button"
          onClick={closeInquiryModal}
          disabled={loading}
          className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)] flex items-center justify-center brutal-btn cursor-pointer disabled:opacity-40"
          aria-label="Close modal"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {successData ? (
          <div className="py-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[var(--accent-mint-soft)] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] text-[var(--text-primary)] flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-2">
              Inquiry Sent Successfully!
            </h3>
            <p className="text-[var(--text-secondary)] text-sm max-w-md mx-auto mb-6 leading-relaxed">
              {successData.message}
            </p>

            <div className="inline-block bg-[var(--bg-canvas)] border-2 border-[var(--border-ink)] rounded-xl px-5 py-3 mb-8 text-left">
              <p className="text-[11px] font-mono uppercase text-[var(--text-muted)] tracking-wider font-bold mb-0.5">
                Reference ID
              </p>
              <p className="text-xs sm:text-sm font-mono font-bold text-[var(--accent-primary)] select-all">
                {successData.leadId}
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={closeInquiryModal}
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-surface)] font-bold text-sm brutal-btn cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 pr-10">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[var(--accent-cyan-soft)] border border-[var(--border-ink)] text-[var(--text-primary)] font-bold mb-2">
                Let&apos;s Build Together
              </span>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight">
                Start Your Project
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                Fill in your details below and our team will prepare a custom
                proposal and scope timeline.
              </p>
            </div>

            {errorMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-[var(--accent-rose-soft)] border-2 border-[var(--border-ink)] text-[var(--text-primary)] text-xs sm:text-sm font-medium flex items-start gap-2.5">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-rose)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5">
                  Full Name <span className="text-[var(--accent-rose)]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sidharth Gautam"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <p className="text-[11px] text-[var(--text-muted)] italic">
                * Please provide either email or phone so we can reach you.
              </p>

              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5">
                  Interested Package / Service
                </label>
                <select
                  value={packageChoice}
                  onChange={(e) => setPackageChoice(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="none">
                    Custom Quote / General Discussion
                  </option>
                  {packageOptions.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name}{" "}
                      {pkg.priceInr
                        ? `— ₹${pkg.priceInr.toLocaleString("en-IN")}`
                        : "(Custom)"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5">
                  Company / Startup Name{" "}
                  <span className="text-[var(--text-muted)] text-[10px] lowercase font-sans font-normal">
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Acme Innovations"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5">
                  Project Details / Requirements{" "}
                  <span className="text-[var(--text-muted)] text-[10px] lowercase font-sans font-normal">
                    (optional)
                  </span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe what you are looking to build, desired features, or launch timeline..."
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-text)] brutal-btn disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <span>Submit Project Inquiry &rarr;</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
