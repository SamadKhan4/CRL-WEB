
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

import privacyImage from '../../assets/Services/WhatFLT.png';

export function PrivacyPolicySection() {
  return (
    <section className="w-full bg-[#F5F6F8] px-4 py-14 md:px-8 md:py-20">
      <div
        className="
          mx-auto grid w-full max-w-[1500px]
          grid-cols-1 items-center gap-9
          overflow-hidden rounded-[22px]
          border border-[#E9EDF2] bg-white
          p-5 shadow-[0_8px_35px_rgba(7,17,31,0.045)]
          md:grid-cols-2 md:gap-12 md:p-9
          lg:gap-16 lg:p-12
        "
      >
        {/* LEFT IMAGE */}
        <div className="relative min-h-[260px] overflow-hidden rounded-2xl md:min-h-[390px]">
          <img
            src={privacyImage}
            alt="CRL transportation and customer service"
            loading="lazy"
            className="
              absolute inset-0 h-full w-full
              object-cover transition-transform
              duration-700 hover:scale-105
            "
          />

          {/* IMAGE OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111F]/60 via-transparent to-transparent" />

          {/* IMAGE LABEL */}
          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#07111F]/70 px-4 py-2 backdrop-blur-md">
            <ShieldCheck size={17} className="text-[#FF535A]" />
            <span className="text-xs font-semibold tracking-wide text-white">
              Your Privacy Matters
            </span>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col items-start py-2 md:py-5">

          {/* EYEBROW */}
         <p className="
  font-['Instrument_Sans',sans-serif]
  text-sm font-semibold 
  tracking-[1.6px] text-[#D71920]
">
  Privacy & Security
</p>

          {/* HEADING */}
          <h2
            className="
              mt-5 max-w-[550px]
              font-['Instrument_Sans',sans-serif]
              text-3xl font-bold leading-[1.15]
              tracking-[-1.3px] text-[#07111F]
              sm:text-4xl lg:text-[46px]
            "
          >
            Your Trust.
            <br />
            Our <span className="text-[#07111F]">Responsibility.</span>
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5 max-w-[540px]
              font-['Instrument_Sans',sans-serif]
              text-sm leading-7 text-[#667085]
              sm:text-base
            "
          >
            At Chaple Roadlines Pvt. Ltd. (CRL), we understand
            the importance of protecting your personal information.
            We are committed to handling the information you share
            with care and transparency while you interact with our
            website and services.
          </p>

          <p
            className="
              mt-3 max-w-[540px]
              font-['Instrument_Sans',sans-serif]
              text-sm leading-7 text-[#667085]
              sm:text-base
            "
          >
            Our Privacy Policy explains how information may be
            collected, used and protected, helping you understand
            your privacy and the way your information is handled.
          </p>

          {/* BUTTON */}
          <Link
            to="/privacy-policy"
            className="
              group mt-7 inline-flex items-center
              gap-3 rounded-full bg-[#D71920]
              py-2 pl-6 pr-2
              font-['Instrument_Sans',sans-serif]
              text-sm font-semibold text-white
              no-underline shadow-[0_6px_18px_rgba(215,25,32,0.18)]
              transition-all duration-300
              hover:-translate-y-1 hover:bg-[#07111F]
              hover:shadow-lg
            "
          >
            View Privacy Policy

            <span
              className="
                flex h-9 w-9 items-center justify-center
                rounded-full bg-white text-[#D71920]
                transition-transform duration-300
                group-hover:rotate-45
              "
            >
              <ArrowUpRight size={19} />
            </span>
          </Link>

          {/* BOTTOM NOTE */}
          <div className="mt-7 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-[#667085]">
              Transparency, care and responsible information handling.
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
