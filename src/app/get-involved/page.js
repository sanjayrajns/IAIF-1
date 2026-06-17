"use client";

import { useState } from "react";
import SectionReveal from "@/components/SectionReveal";
import WhoWeServe from "@/components/WhoWeServe";
import { JOIN_PATHS } from "@/lib/constants";

export default function GetInvolvedPage() {
  const [selectedAmount, setSelectedAmount] = useState("5000");
  const [customAmount, setCustomAmount] = useState("");
  const [donationFrequency, setDonationFrequency] = useState("one-time");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const amounts = ["2500", "5000", "10000", "25000"];

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="pt-24 space-y-0">
      {/* Page Header */}
      <section className="bg-card py-12 md:py-20 border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Join the Movement
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-navy tracking-tight">
              Get Involved
            </h1>
            <p className="text-lg font-sans text-ink/75 leading-relaxed font-light pt-2 max-w-2xl">
              Whether you are a student eager to learn, an educator looking to innovate, or an industry leader wanting to give back, IAIF is your platform. Together, let&apos;s build a future that is technically advanced, ethically sound, and proudly Bharat.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Entry Pathways */}
      <section className="py-14 md:py-24 bg-ivory border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOIN_PATHS.map((path, idx) => (
              <SectionReveal key={path.id} delay={idx * 100}>
                <div
                  id={path.id}
                  className="bg-card border border-hairline p-8 flex flex-col justify-between h-full hover:border-gold/40 transition-editorial duration-300"
                >
                  <div className="space-y-4">
                    <span className="text-[10px] font-sans uppercase tracking-widest text-terracotta font-bold">
                      Path 0{idx + 1}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-navy tracking-tight">
                      {path.title}
                    </h3>
                    <p className="text-xs font-sans text-ink/70 leading-relaxed">
                      {path.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <LinkOrButton label={path.cta} id={path.id} />
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Restrained Donation Module */}
      <section id="donate" className="py-16 md:py-24 lg:py-32 bg-card border-b border-hairline overflow-hidden">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-4 mb-12">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Mobilize Funds
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              Support the Mission
            </h2>
            <p className="text-sm font-sans text-ink/60 max-w-xl mx-auto leading-relaxed">
              We leverage funding to support events, innovation sprints, and R&amp;D projects. All support is compliant with strict compliance guidelines, without any self-interest strings attached.
            </p>
          </div>

          <div className="bg-ivory border border-hairline p-5 sm:p-8 md:p-12">
            {formSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <span className="text-gold text-4xl block">✓</span>
                <h3 className="font-serif text-2xl font-medium text-navy">
                  Thank You for Your Trust
                </h3>
                <p className="text-sm font-sans text-ink/70 max-w-md mx-auto leading-relaxed">
                  We will redirect you shortly to our compliant secure payment gateway. An invoice and 80G tax-exemption certificate will be generated and sent to your email.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs font-sans uppercase tracking-wider text-terracotta border-b border-terracotta mt-4 font-semibold"
                >
                  Make another contribution
                </button>
              </div>
            ) : (
              <form onSubmit={handleDonateSubmit} className="space-y-8">
                {/* Frequency selector */}
                <div className="flex justify-center border-b border-hairline pb-6">
                  <div className="flex flex-wrap justify-center bg-card p-1 border border-hairline rounded-sm gap-1">
                    <button
                      type="button"
                      onClick={() => setDonationFrequency("one-time")}
                      className={`px-4 sm:px-6 py-2.5 text-xs font-sans uppercase tracking-wider font-semibold rounded-sm transition-colors ${
                        donationFrequency === "one-time"
                          ? "bg-navy text-white"
                          : "text-navy/70 hover:text-navy"
                      }`}
                    >
                      One-Time Support
                    </button>
                    <button
                      type="button"
                      onClick={() => setDonationFrequency("monthly")}
                      className={`px-6 py-2 text-xs font-sans uppercase tracking-wider font-semibold rounded-sm transition-colors ${
                        donationFrequency === "monthly"
                          ? "bg-navy text-white"
                          : "text-navy/70 hover:text-navy"
                      }`}
                    >
                      Sustain Monthly
                    </button>
                  </div>
                </div>

                {/* Amount buttons */}
                <div className="space-y-4">
                  <span className="block text-xs font-sans uppercase tracking-widest text-ink/50 font-semibold text-center">
                    Select Contribution (INR)
                  </span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {amounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount("");
                        }}
                        className={`py-4 border text-sm font-serif font-medium transition-editorial duration-300 rounded-sm ${
                          selectedAmount === amount && !customAmount
                            ? "bg-navy text-white border-navy"
                            : "bg-card text-navy border-hairline hover:border-gold"
                        }`}
                      >
                        ₹{parseInt(amount).toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>

                  {/* Custom input */}
                  <div className="max-w-xs mx-auto pt-2">
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount("");
                      }}
                      placeholder="Or enter custom amount (₹)"
                      className="w-full text-center px-4 py-3 bg-card border border-hairline text-ink text-sm font-sans focus:outline-none focus:border-gold transition-colors placeholder:text-ink/40"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="text-center pt-4 border-t border-hairline/60">
                  <button
                    type="submit"
                    className="px-10 py-4 bg-navy text-ivory text-xs font-sans uppercase tracking-[0.15em] font-semibold border border-navy hover:bg-transparent hover:text-navy hover:border-gold transition-editorial duration-300"
                  >
                    Proceed to support (₹
                    {(customAmount || selectedAmount
                      ? parseInt(customAmount || selectedAmount).toLocaleString("en-IN")
                      : "0")}{" "}
                    {donationFrequency === "monthly" ? "/ month" : ""})
                  </button>
                  <p className="text-[10px] font-sans text-ink/40 mt-3 italic">
                    Contributions are eligible for tax exemption under section 80G of the Income Tax Act.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <WhoWeServe />
    </div>
  );
}

// Simple Helper component to trigger form alerts or navigation
function LinkOrButton({ label, id }) {
  const handleClick = () => {
    alert(`Registration form for ${label} will open shortly. Please check contact details for immediate query submissions.`);
  };

  return (
    <button
      onClick={handleClick}
      className="w-full py-3 bg-navy text-ivory text-xs font-sans uppercase tracking-[0.1em] font-semibold text-center border border-navy hover:bg-transparent hover:text-navy hover:border-gold transition-all duration-300"
    >
      {label}
    </button>
  );
}
