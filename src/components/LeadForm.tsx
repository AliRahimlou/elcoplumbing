"use client";

import { useState, useRef, useEffect } from "react";
import { BadgeCheckIcon } from "@/components/icons/PlumbingIcons";

const serviceOptions = [
  "Emergency Plumbing Repair",
  "Drain Cleaning",
  "Water Heater Installation/Repair",
  "Sewer Line Repair",
  "Pipe Repair/Replacement",
  "Toilet Repair/Installation",
  "Faucet Repair/Installation",
  "Garbage Disposal Repair",
  "Plumbing Inspection",
  "Other Plumbing Service",
];

const inputClasses =
  "w-full border border-border rounded-lg px-4 py-3 text-base text-text-primary bg-white focus:ring-2 focus:ring-copper focus:border-copper outline-none transition-colors";

const labelClasses = "text-sm font-medium text-text-primary mb-1.5 block";

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service_needed: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const successRef = useRef<HTMLHeadingElement>(null);

  // Move focus to success heading when submission succeeds
  useEffect(() => {
    if (status === "success" && successRef.current) {
      successRef.current.focus();
    }
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit");
      }

      setStatus("success");
      setFormData({ name: "", phone: "", email: "", address: "", service_needed: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-success-bg border border-success rounded-xl p-8 text-center">
        <div className="flex justify-center mb-4 text-success">
          <BadgeCheckIcon className="w-12 h-12" />
        </div>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="text-2xl font-bold text-success mb-2 font-display outline-none"
        >
          Thank You!
        </h3>
        <p className="text-text-body mb-4">
          Your request has been received. Our plumbing team will contact you shortly.
        </p>
        <p className="text-text-body text-sm">
          For immediate assistance, call{" "}
          <a
            href="tel:+16787721218"
            className="font-bold underline text-copper"
            aria-label="Call ELCO Plumbing at (678) 772-1218"
          >
            (678) 772-1218
          </a>
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-copper underline text-sm hover:text-copper-hover"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto space-y-5"
      noValidate
    >
      {status === "error" && (
        <div
          className="bg-error-bg border border-error text-error px-4 py-3 rounded-lg text-sm"
          role="alert"
        >
          {errorMessage}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            required
            aria-required="true"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClasses}
            placeholder="John Smith"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            required
            aria-required="true"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={inputClasses}
            placeholder="(678) 772-1218"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={inputClasses}
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label htmlFor="address" className={labelClasses}>
            Service Address
          </label>
          <input
            type="text"
            id="address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className={inputClasses}
            placeholder="123 Main St, Marietta, GA"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClasses}>
          Service Needed <span aria-hidden="true">*</span>
        </label>
        <select
          id="service"
          required
          aria-required="true"
          value={formData.service_needed}
          onChange={(e) => setFormData({ ...formData, service_needed: e.target.value })}
          className={inputClasses}
        >
          <option value="">Select a service...</option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Describe Your Issue
        </label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={inputClasses}
          placeholder="Tell us about your plumbing issue..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-copper hover:bg-copper-hover text-white font-display font-bold py-4 px-6 rounded-xl text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[56px]"
      >
        {status === "submitting" ? "Submitting..." : "Get My Free Estimate"}
      </button>

      <p className="text-xs text-text-muted text-center">
        By submitting, you agree to be contacted by ELCO Plumbing regarding your plumbing needs.
      </p>
    </form>
  );
}
