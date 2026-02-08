"use client";

import { useState } from "react";
import { ArrowLeft, Calendar, Clock, User, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CustomSelect } from "@/components/ui/custom-select";
import { CustomDatePicker } from "@/components/ui/custom-date-picker";

export default function BookPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    service: "",
    message: ""
  });

  const serviceOptions = [
    { value: "Strategic Consulting", label: "Strategic Consulting" },
    { value: "Business Transformation", label: "Business Transformation" },
    { value: "Operational Optimization", label: "Operational Optimization" },
    { value: "Market Analysis", label: "Market Analysis" },
    { value: "Growth Strategy", label: "Growth Strategy" },
    { value: "Other", label: "Other" }
  ];

  const timeOptions = [
    { value: "9:00 AM", label: "9:00 AM" },
    { value: "10:00 AM", label: "10:00 AM" },
    { value: "11:00 AM", label: "11:00 AM" },
    { value: "12:00 PM", label: "12:00 PM" },
    { value: "2:00 PM", label: "2:00 PM" },
    { value: "3:00 PM", label: "3:00 PM" },
    { value: "4:00 PM", label: "4:00 PM" },
    { value: "5:00 PM", label: "5:00 PM" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const whatsappNumber = "09110178509";
    const message = `
*New Booking Request - Kekosi*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Service:* ${formData.service}
*Message:* ${formData.message}

Please confirm this booking appointment.
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <Button variant="ghost" asChild className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </Button>

      <header className="mb-12 space-y-4">
        <h1 className="text-4xl tracking-tighter font-normal md:text-5xl">
          Book a Consultation
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Schedule your consultation with Kekosi. Fill out the form below and we'll send your booking details via WhatsApp.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
              <User className="h-4 w-4" />
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-md border border-foreground/10 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="John Doe"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium">
              <MessageSquare className="h-4 w-4" />
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-md border border-foreground/10 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium">
              <User className="h-4 w-4" />
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-md border border-foreground/10 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              placeholder="+234 800 000 0000"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="service" className="flex items-center gap-2 text-sm font-medium">
              <Calendar className="h-4 w-4" />
              Service Type *
            </label>
            <CustomSelect
              value={formData.service}
              onChange={(value) => setFormData({ ...formData, service: value })}
              options={serviceOptions}
              placeholder="Select a service"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="date" className="flex items-center gap-2 text-sm font-medium">
              <Calendar className="h-4 w-4" />
              Preferred Date *
            </label>
            <CustomDatePicker
              value={formData.date}
              onChange={(value) => setFormData({ ...formData, date: value })}
              placeholder="Select a date"
              minDate={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="time" className="flex items-center gap-2 text-sm font-medium">
              <Clock className="h-4 w-4" />
              Preferred Time *
            </label>
            <CustomSelect
              value={formData.time}
              onChange={(value) => setFormData({ ...formData, time: value })}
              options={timeOptions}
              placeholder="Select a time"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium">
            Additional Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-md border border-foreground/10 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Tell us about your business needs or any specific requirements..."
          />
        </div>

        <Button type="submit" className="w-full" size="lg">
          <MessageSquare className="mr-2 h-4 w-4" />
          Send Booking
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          After submitting this form, you'll be redirected to WhatsApp to confirm your booking.
        </p>
      </form>
    </div>
  );
}
