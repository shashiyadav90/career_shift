
import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    enquiryType: "",
    organisation: "",
    message: "",
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your contact API here.
    console.log("Contact enquiry:", form);
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#df245c]";

  return (
    <main className="bg-[#f7f8fa] text-[#071b49]">

      {/* Hero */}
      <section className="px-5 pb-14 pt-20 sm:pt-24">
        <div className="mx-auto max-w-7xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
            Contact
          </span>

          <h1 className="mt-5 text-4xl font-extrabold sm:text-6xl">
            Start a conversation
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
            Every enquiry is reviewed personally. We aim to respond within
            2 business days.
          </p>
        </div>
      </section>

      {/* Contact Details and Form */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[0.85fr_1.15fr]">

        {/* Contact Information */}
        <div className="space-y-9">

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400">
              Email
            </h2>

            <a
              href="mailto:connect@careershifts.in"
              className="mt-3 inline-block text-lg font-bold transition hover:text-[#df245c]"
            >
              connect@careershifts.in
            </a>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400">
              Phone
            </h2>

            <a
              href="tel:+919581088111"
              className="mt-3 inline-block text-lg font-bold transition hover:text-[#df245c]"
            >
              +91 95810 88111
            </a>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400">
              Registered Entity
            </h2>

            <h3 className="mt-4 text-lg font-bold leading-7">
              Ravyanantha Career Shifts Consulting India (OPC) Private Limited
            </h3>

            <p className="mt-4 text-sm leading-8 text-gray-600">
              E1204, Sattva East Crest,
              <br />
              Virgo Nagar, Kondasapura,
              <br />
              Old Madras Road,
              <br />
              Bengaluru, Karnataka 560049,
              <br />
              India
            </p>

            <div className="mt-5 space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-semibold text-[#071b49]">CIN:</span>{" "}
                U70200KA2024OPC190410
              </p>

              <p>
                <span className="font-semibold text-[#071b49]">GSTIN:</span>{" "}
                29AANCR7745P1Z7
              </p>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-7 sm:p-10">
          <h2 className="text-2xl font-bold">
            Send an enquiry
          </h2>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Name *
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email *
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email address"
                required
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Phone
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your phone number"
                className={inputClass}
              />
            </div>

            {/* Enquiry Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                I am enquiring as *
              </label>

              <select
                name="enquiryType"
                value={form.enquiryType}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">Choose</option>
                <option value="Organisation">Organisation</option>
                <option value="Individual">Individual</option>
              </select>
            </div>

            {/* Organisation */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Organisation (if any)
              </label>

              <input
                type="text"
                name="organisation"
                value={form.organisation}
                onChange={handleChange}
                placeholder="Organisation name"
                className={inputClass}
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                What would you like to talk about? *
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                required
                placeholder="Tell us a little about your enquiry..."
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Consent */}
            <label className="flex items-start gap-3 text-sm leading-7 text-gray-600">
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
                required
                className="mt-2 h-4 w-4 shrink-0 accent-[#df245c]"
              />

              <span>
                I agree to Career Shifts using these details to reply, as
                described in the{" "}
                <a
                  href="/privacy"
                  className="font-semibold text-[#df245c] underline"
                >
                  privacy notice
                </a>.
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-full bg-[#df245c] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bf1749]"
            >
              Send enquiry →
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
