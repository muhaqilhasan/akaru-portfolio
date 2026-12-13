"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  Send,
  Check,
  Copy,
  MapPin,
} from "lucide-react";
import { GithubIcon, InstagramIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = SITE_CONFIG.socials.email;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSubmitted(false);
    setStatusMessage("");

    const { name, email, subject, message } = formState;

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SITE_CONFIG.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            _subject: `[Portfolio] ${subject}`,
            message,
            _template: "table",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("FormSubmit request failed");
      }

      setSubmitted(true);
      setStatusMessage("Message sent directly to email! Thank you for reaching out.");
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch {
      // Fallback: open pre-filled email client directly to official Gmail
      const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(mailtoBody)}`;
      window.location.href = mailtoUrl;
      setSubmitted(true);
      setStatusMessage("Opening your email app to send the message directly...");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-blue-400">
            <Mail className="h-3.5 w-3.5" />
            05 / Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build something{" "}
            <span className="text-gradient-electric">extraordinary together.</span>
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Have a project idea, freelance inquiry, or collaboration in mind? Drop a message or
            reach out directly via WhatsApp or email.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Info + WhatsApp + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
                    Direct Email
                  </p>
                  <a
                    href={SITE_CONFIG.socials.email}
                    className="mt-1.5 block break-all font-display text-sm font-semibold text-white transition-colors hover:text-blue-400 sm:text-base"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-blue-400" />
                    {SITE_CONFIG.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Email Address"
                  className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-blue-400/50 hover:text-white"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* WhatsApp Quick CTA Card */}
            <div className="glass-card relative overflow-hidden rounded-3xl border-emerald-500/20 p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-emerald-500/15 blur-2xl"
              />
              <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                Fast Response
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                Chat via WhatsApp
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Prefer a quick conversation? Message me directly on WhatsApp for project timelines,
                estimates, or collaborations.
              </p>
              <div className="mt-5">
                <MagneticButton>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message on WhatsApp
                  </a>
                </MagneticButton>
              </div>
            </div>

            {/* Social Media Grid */}
            <div className="glass-card rounded-3xl p-6">
              <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
                Social Channels
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { name: "GitHub", href: SITE_CONFIG.socials.github, icon: GithubIcon },
                  { name: "Instagram", href: SITE_CONFIG.socials.instagram, icon: InstagramIcon },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] py-4 text-xs font-medium text-slate-300 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white"
                    >
                      <Icon className="h-5 w-5 text-blue-400" />
                      {social.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Fill out the form below and I&apos;ll get back to you within 24 hours.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#080c17] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#080c17] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="Project Collaboration / Web App Development"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#080c17] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Tell me about your project, goals, and timeline..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#080c17] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500/70 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={sending}
                    className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:from-blue-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {sending ? "Sending..." : "Send Message"}
                  </button>
                </MagneticButton>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400"
                  >
                    <Check className="h-4 w-4" />
                    {statusMessage}
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
