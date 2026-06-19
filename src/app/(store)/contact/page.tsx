"use client";

import React, { useState } from "react";
import { Mail, MessageCircle, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { ContactSection } from "@/components/common/ContactSection";

interface FaqItem {
  question: string;
  answer: string;
}

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "Are all supplements sold by Supplement Zone 100% genuine?",
      answer: "Yes, absolutely. We source all our products directly from authorized brand importers. Every tub contains the official importer sticker with a scratch verification code. We guarantee 100% authenticity or your money back."
    },
    {
      question: "Do you deliver across India, and how long does it take?",
      answer: "Yes! We ship across India. Local deliveries in Nashik are processed within 24 hours. Delivery to other cities in Maharashtra takes 2-3 business days, and nationwide shipping takes 4-7 business days."
    },
    {
      question: "Can I pay using Cash on Delivery (COD)?",
      answer: "Yes, we support both Cash on Delivery (COD) and secure online payments (via UPI, Credit/Debit cards, Net Banking) integrated through Razorpay."
    },
    {
      question: "How do I track the status of my order?",
      answer: "You can track your order by clicking on 'Order Tracking' in the footer, or navigating to the /orders page. If you ordered as a logged-in user, your history will show up there automatically. Guest users can also see guest order logs."
    },
    {
      question: "What is your return and refund policy?",
      answer: "We offer a 7-day return policy for unopened items in their original packaging with all seals intact. If you receive a damaged product or find an issue, contact us immediately via WhatsApp or email with photos, and we will dispatch a replacement."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  return (
    <div className="pb-16 bg-[#fafafa]">
      
      {/* Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-gray-900 to-[#1a1a1a] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute right-0 top-0 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Get Support & Contact Us
          </h1>
          <p className="text-gray-400 text-sm sm:text-base font-medium max-w-xl mx-auto leading-relaxed">
            Have questions about supplement verification, orders, or fitness suggestions? Reach out to Nashik's experts.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Contact Form Column (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm">
          <ContactSection />
        </div>

        {/* Location & Details Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Support Channels Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
            <h3 className="font-black text-gray-800 text-lg border-b border-gray-50 pb-3">Contact Details</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">Our Retail Store</h4>
                  <p className="text-xs text-gray-550 mt-0.5">Ramwadi, Nashik</p>
                  <p className="text-xs text-gray-450">Maharashtra, India - 422001</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">WhatsApp / Call Support</h4>
                  <p className="text-xs text-brand-red font-black mt-0.5">+91 7249611374, +91 9529680665</p>
                  <p className="text-[10px] text-gray-400">Available: 10:00 AM - 9:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-sm text-gray-800">Email Address</h4>
                  <a 
                    href="mailto:contact@supplementzone.in" 
                    className="text-xs text-brand-red font-black hover:underline"
                  >
                    contact@supplementzone.in
                  </a>
                  <p className="text-[10px] text-gray-400">Average response: Under 4 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="bg-white p-4 rounded-3xl border border-gray-150 shadow-sm overflow-hidden h-72 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.1916960010996!2d73.7801833!3d20.0003507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb28ec9a41ad%3A0xe5a1b3be0558e7fd!2sRamwadi%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1718790000000!5m2!1sen!2sin" 
              className="w-full h-full border-none rounded-2xl"
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Supplement Zone Location Map"
            />
          </div>

        </div>

      </div>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="h-6 w-6 text-brand-red" />
            <h2 className="text-xl sm:text-2xl font-black text-gray-800">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="border border-gray-100 rounded-2xl overflow-hidden transition-all bg-gray-50/50"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-extrabold text-sm sm:text-base text-gray-800 hover:bg-gray-50 transition-colors"
                >
                  <span>{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="h-5 w-5 text-gray-500 shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500 shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-500 font-medium leading-relaxed bg-white border-t border-gray-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
