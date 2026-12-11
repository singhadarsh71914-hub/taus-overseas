"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "Garlic",
    quantity: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // NOTE: This is currently wired to open a mail client. 
    // You can swap this out later with a real backend API like Formspree, Resend, or your own API route.
    const subject = `Quote Request from ${formData.name} at ${formData.company}`;
    const body = `Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
Phone: ${formData.phone}
Product Interest: ${formData.product}
Quantity: ${formData.quantity}

Message:
${formData.message}`;

    const mailtoLink = `mailto:sales@tausoverseas.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Request a Quote</h1>
          <p className="text-xl text-gray-600 mb-12">
            Let us know your requirements, and our team will get back to you with pricing, specifications, and shipping details within 24 hours.
          </p>

          <div className="space-y-8 premium-card p-8 rounded-sm">
            <h3 className="text-2xl font-serif font-bold mb-4">Direct Contact</h3>
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">Email</p>
              <a href="mailto:sales@tausoverseas.com" className="text-primary hover:text-primary-hover text-lg font-medium">sales@tausoverseas.com</a>
            </div>
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">WhatsApp / Phone</p>
              <a href="tel:+919876543210" className="text-primary hover:text-primary-hover text-lg font-medium">+91 98765 43210</a>
              <p className="text-sm text-gray-500 mt-1">(Replace with actual numbers)</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">Office</p>
              <p className="text-lg text-gray-800">
                Gujarat, India<br/>
                (Full address to be provided)
              </p>
            </div>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="premium-card p-8 rounded-sm space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-border rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">Company Name *</label>
                <input required type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 border border-border rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-border rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone / WhatsApp *</label>
                <input required type="text" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-border rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="product" className="block text-sm font-semibold text-gray-700 mb-2">Product Interest *</label>
                <select id="product" name="product" value={formData.product} onChange={handleChange} className="w-full px-4 py-3 border border-border rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors bg-white">
                  <option value="Garlic">Dehydrated Garlic</option>
                  <option value="Onion">Dehydrated Onion</option>
                  <option value="Both">Both</option>
                </select>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">Quantity (Approx) *</label>
                <input required type="text" id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="e.g. 1 FCL, 25 MT" className="w-full px-4 py-3 border border-border rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors" />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Additional Details</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full px-4 py-3 border border-border rounded-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-colors resize-none" placeholder="Target destination, specific mesh sizes, certifications required, etc."></textarea>
            </div>

            <button type="submit" className="w-full py-4 bg-primary text-background rounded-sm font-semibold transition-colors text-lg border border-primary">
              Send Request via Email Client
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
