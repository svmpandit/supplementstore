"use client";

import React, { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export const ContactSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    
    setLoading(true);
    // Simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail("");
      setMessage("");
      
      // Auto reset success message after 5s
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact-section" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-2xl">
        <div className="space-y-6 text-center lg:text-left">
          
          <h2 className="text-3xl sm:text-4xl font-black text-gray-800 tracking-tight">
            Contact Us
          </h2>
          
          <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
            We'd love to help. Reach us using any of the details below.
          </p>

          {/* Contact Details List */}
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <Mail className="h-5 w-5 text-brand-red shrink-0" />
              <span className="text-sm font-extrabold text-gray-700">Email:</span>
              <a 
                href={`mailto:${siteConfig.emails[0]}`} 
                className="text-sm font-black text-brand-red hover:underline"
              >
                {siteConfig.emails[0]}
              </a>
            </div>

            <div className="flex items-start gap-3 justify-center lg:justify-start">
              <MessageCircle className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
              <span className="text-sm font-extrabold text-gray-700">WhatsApp:</span>
              <span className="text-sm font-black text-brand-red">
                {siteConfig.phones.join(", ")}
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 pt-6 text-left">
            <div>
              <label htmlFor="contact-email" className="block text-sm font-extrabold text-gray-750 mb-1.5">
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-extrabold text-gray-750 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 h-11 bg-brand-red text-white hover:bg-brand-red-dark font-black text-sm rounded-xl transition-all shadow-md active:scale-95 disabled:bg-gray-300"
            >
              {loading ? (
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {loading ? "Sending..." : "Send"}
            </button>

            {submitted && (
              <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-extrabold animate-fade-in-down">
                Message sent successfully! We will get back to you shortly.
              </div>
            )}
          </form>

        </div>
      </div>
    </section>
  );
};
