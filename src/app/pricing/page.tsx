"use client";

import Link from "next/link";
import { useState } from "react";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
      <button
        className="w-full flex items-center justify-between text-left group"
        onClick={() => setOpen(!open)}
      >
        <span className="text-base font-bold text-slate-900 dark:text-slate-100">{question}</span>
        <span className={`material-symbols-outlined text-slate-400 group-hover:text-primary transition-all ${open ? "rotate-180" : ""}`}>
          expand_more
        </span>
      </button>
      {open && (
        <div className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 mb-6 tracking-tight">Simple, transparent pricing</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Choose the plan that fits your firm&apos;s scale. Upgrade or downgrade anytime as your project needs evolve.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Monthly</span>
          <button className="relative w-12 h-6 bg-slate-200 dark:bg-slate-700 rounded-full p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-primary">
            <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full"></div>
          </button>
          <span className="text-sm font-medium text-slate-900 dark:text-slate-100">Yearly <span className="text-primary font-bold">(Save 20%)</span></span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {/* Starter */}
        <div className="flex flex-col p-8 bg-white dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">Starter</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">$49</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">/mo</span>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Perfect for individual architects and solo practitioners.</p>
          </div>
          <button className="w-full py-3 px-4 mb-8 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            Start Free Trial
          </button>
          <ul className="space-y-4 flex-grow">
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              5 AI renders/mo
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Basic DWG export
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Community support
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Standard Resolution
            </li>
          </ul>
        </div>

        {/* Professional (Featured) */}
        <div className="relative flex flex-col p-8 bg-white dark:bg-slate-900 rounded-xl border-2 border-primary shadow-xl scale-105 z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full">
            Most Popular
          </div>
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">Professional</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">$149</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">/mo</span>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Scale your firm with powerful AI-driven workflows.</p>
          </div>
          <button className="w-full py-3 px-4 mb-8 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            Get Professional
          </button>
          <ul className="space-y-4 flex-grow">
            <li className="flex items-start gap-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              AI-Native 3D Generation
            </li>
            <li className="flex items-start gap-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              Unlimited Compliance Reports
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              BIM Integration
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Priority Support
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Up to 10 Team Seats
            </li>
          </ul>
        </div>

        {/* Enterprise */}
        <div className="flex flex-col p-8 bg-white dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">Enterprise</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Custom</span>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">For large-scale firms requiring tailored solutions.</p>
          </div>
          <button className="w-full py-3 px-4 mb-8 border-2 border-slate-900 dark:border-slate-100 text-slate-900 dark:text-slate-100 font-bold rounded-xl hover:bg-slate-900 hover:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 transition-colors">
            Contact Sales
          </button>
          <ul className="space-y-4 flex-grow">
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Custom AI training
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              SSO/SAML Authentication
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Dedicated account manager
            </li>
            <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              Unlimited team seats
            </li>
          </ul>
        </div>
      </div>

      {/* Technical Comparison Table */}
      <div className="mb-24">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 text-center">Compare technical features</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <table className="w-full text-left bg-white dark:bg-slate-900/40 border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="p-6 text-sm font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800">Feature</th>
                <th className="p-6 text-sm font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 text-center">Starter</th>
                <th className="p-6 text-sm font-semibold text-primary border-b border-slate-200 dark:border-slate-800 text-center bg-primary/5">Professional</th>
                <th className="p-6 text-sm font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-6 text-sm font-medium text-slate-900 dark:text-slate-100">AI 3D Generation</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center italic">Draft only</td>
                <td className="p-6 text-sm text-slate-900 dark:text-slate-100 font-semibold text-center bg-primary/5">High-fidelity</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">Custom models</td>
              </tr>
              <tr>
                <td className="p-6 text-sm font-medium text-slate-900 dark:text-slate-100">DWG Export</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">Basic</td>
                <td className="p-6 text-sm text-slate-900 dark:text-slate-100 font-semibold text-center bg-primary/5">Advanced</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">Full suite</td>
              </tr>
              <tr>
                <td className="p-6 text-sm font-medium text-slate-900 dark:text-slate-100">BIM Integration</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">
                  <span className="material-symbols-outlined text-slate-300 dark:text-slate-700">close</span>
                </td>
                <td className="p-6 text-sm text-primary font-semibold text-center bg-primary/5">
                  <span className="material-symbols-outlined">check_circle</span>
                </td>
                <td className="p-6 text-sm text-slate-900 dark:text-slate-100 text-center">Custom API</td>
              </tr>
              <tr>
                <td className="p-6 text-sm font-medium text-slate-900 dark:text-slate-100">Team Seats</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">1</td>
                <td className="p-6 text-sm text-slate-900 dark:text-slate-100 font-semibold text-center bg-primary/5">Up to 10</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">Unlimited</td>
              </tr>
              <tr>
                <td className="p-6 text-sm font-medium text-slate-900 dark:text-slate-100">Compliance Reporting</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">Standard</td>
                <td className="p-6 text-sm text-slate-900 dark:text-slate-100 font-semibold text-center bg-primary/5">Unlimited Auto-Gen</td>
                <td className="p-6 text-sm text-slate-600 dark:text-slate-400 text-center">Global Standards</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mb-24">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 mb-10 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <FaqItem
            question="Can I switch plans later?"
            answer="Absolutely. You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
          />
          <FaqItem
            question="How does the 14-day trial work?"
            answer="Start with any plan and explore all features for 14 days. No credit card is required to begin, and we'll remind you before your trial ends."
          />
          <FaqItem
            question="What is AI-Native 3D Generation?"
            answer="Our proprietary engine generates complex, spatially accurate 3D models directly from your 2D sketches or text descriptions, compliant with local building codes."
          />
          <FaqItem
            question="Do you offer discounts for non-profits or education?"
            answer="Yes, we provide special pricing for verified educational institutions and non-profit organizations. Contact our support team to learn more."
          />
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mb-16">
        <p className="text-slate-600 dark:text-slate-400 mb-4">Still have questions?</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/about" className="text-primary font-bold hover:underline">Learn more about us</Link>
          <span className="hidden sm:inline text-slate-300">|</span>
          <Link href="/" className="text-primary font-bold hover:underline">Explore the platform</Link>
        </div>
      </div>
    </main>
  );
}
