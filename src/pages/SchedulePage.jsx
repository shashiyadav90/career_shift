
import React, { useState } from "react";

const BOOKING_URL = "https://calendar.app.google/kvCCR3fbj9geayiF9";

export default function SchedulePage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        timezone: "",
        enquiryType: "",
        message: "",
        consent: false,
    });

    const [submitted, setSubmitted] = useState(false);

    const inputClass =
        "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#071b49] outline-none transition focus:border-[#df245c]";

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Schedule enquiry:", form);
        setSubmitted(true);
    };

    return (
        <main className="bg-[#f7f8fa] text-[#071b49]">
            {/* Hero */}
            <section className="px-5 pb-16 pt-20 sm:pb-20 sm:pt-28">
                <div className="mx-auto max-w-7xl">
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
                        Start a conversation
                    </span>

                    <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
                        Choose a time that suits{" "}
                        <span className="font-serif italic font-normal text-[#df245c]">
                            your
                        </span>{" "}
                        time zone.
                    </h1>

                    <p className="mt-7 max-w-3xl text-base leading-8 text-gray-600">
                        Sessions are held online, so we work with leaders and
                        organisations wherever they are, including South-East Asia, the
                        Middle East, the UK, the US and India. The first conversation is
                        always confidential, with no proposal on the table.
                    </p>
                </div>
            </section>

            {/* Booking options */}
            <section className="px-5 pb-20">
                <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
                    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8 sm:p-10">
                        <span className="text-sm font-bold uppercase tracking-[0.15em] text-[#df245c]">
                            For individuals
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold">
                            30-minute conversation
                        </h2>

                        <p className="mt-5 flex-1 text-sm leading-8 text-gray-600">
                            For leaders and professionals at a crossroads, stepping into a
                            bigger role, returning from a break, or considering a career
                            transition.
                        </p>

                        <a
  href={BOOKING_URL}
  target="_blank"
  rel="noreferrer"
  className="mt-8 inline-flex w-fit items-center justify-center rounded-full !bg-[#df245c] px-7 py-3.5 text-sm font-bold !text-white transition hover:!bg-[#071b49] hover:!text-white"
>
                            Book 30 minutes →
                        </a>
                    </article>

                    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8 sm:p-10">
                        <span className="text-sm font-bold uppercase tracking-[0.15em] text-[#df245c]">
                            For organisations
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold">
                            60-minute conversation
                        </h2>

                        <p className="mt-5 flex-1 text-sm leading-8 text-gray-600">
                            For leadership teams, HR and L&D heads looking at leadership
                            alignment, development journeys, culture or executive coaching.
                        </p>


                        <a
                            href={BOOKING_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-8 inline-flex w-fit items-center justify-center rounded-full !bg-[#df245c] px-7 py-3.5 text-sm font-bold !text-white transition hover:!bg-[#071b49] hover:!text-white"
                        >
                            Book 60 minutes →
                        </a>

                    </article>
                </div>

                <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-7 text-gray-500">
                    Choose any open slot. A video link and a calendar invitation arrive
                    by email, and you can reschedule from that email. You will see times
                    in your own time zone on the booking page.
                </p>
            </section>

            {/* Enquiry form */}
            <section className="bg-white px-5 py-20">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#df245c]">
                            Get in touch
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                            Prefer to write first?
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-gray-600">
                            If you cannot find a time that works, send a short note and we
                            will reply personally within 2 business days.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-[#f7f8fa] p-6 sm:p-9">
                        {submitted ? (
                            <div className="py-10 text-center">
                                <h3 className="text-2xl font-bold">
                                    Thank you for reaching out.
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-gray-600">
                                    Your enquiry has been recorded in this session. The form
                                    needs a backend connection before it can deliver your
                                    message to Career Shifts.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="text-sm font-semibold">
                                        Your name *
                                    </label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        className={inputClass}
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold">
                                        Your email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        className={inputClass}
                                        placeholder="Enter your email"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold">
                                        Your country and time zone *
                                    </label>
                                    <input
                                        name="timezone"
                                        value={form.timezone}
                                        onChange={handleChange}
                                        required
                                        className={inputClass}
                                        placeholder="e.g. India - IST (UTC+5:30)"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold">
                                        I am enquiring as *
                                    </label>
                                    <select
                                        name="enquiryType"
                                        value={form.enquiryType}
                                        onChange={handleChange}
                                        required
                                        className={inputClass}
                                    >
                                        <option value="">Select</option>
                                        <option value="individual">An individual</option>
                                        <option value="organisation">An organisation</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold">
                                        What would you like to talk about?
                                    </label>
                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        rows={5}
                                        className={inputClass}
                                        placeholder="Tell us a little about what you are looking for..."
                                    />
                                </div>

                                <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                                    <input
                                        type="checkbox"
                                        name="consent"
                                        checked={form.consent}
                                        onChange={handleChange}
                                        required
                                        className="mt-1 accent-[#df245c]"
                                    />

                                    <span>
                                        I have read the{" "}
                                        <a
                                            href="/privacy"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="font-semibold text-[#df245c] underline"
                                        >
                                            Privacy Notice
                                        </a>{" "}
                                        and agree that Career Shifts may use these details to
                                        respond to me.
                                    </span>
                                </label>

                                <button
                                    type="submit"
                                    className="w-full rounded-full bg-[#df245c] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#071b49]"
                                >
                                    Send →
                                </button>

                                <p className="text-xs leading-6 text-gray-500">
                                    Submitting this form requires a connected backend to deliver
                                    your enquiry.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* Podcast link */}
            <section className="px-5 py-12">
                <div className="mx-auto max-w-7xl text-center">
                    <p className="text-sm text-gray-600">
                        Prefer to listen first?{" "}
                        <a
                            href="/podcast"
                            className="font-bold text-[#df245c] hover:underline"
                        >
                            Try the Career Shifts Podcast →
                        </a>
                    </p>
                </div>
            </section>
        </main>
    );
}
