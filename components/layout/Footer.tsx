"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, Twitter, Linkedin, Instagram, Github } from "lucide-react";
import { COMPANY, SERVICES } from "@/lib/constants";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { icon: Twitter, href: COMPANY.social.twitter, label: "Twitter" },
    { icon: Linkedin, href: COMPANY.social.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: COMPANY.social.instagram, label: "Instagram" },
    { icon: Github, href: COMPANY.social.github, label: "GitHub" },
  ];

  return (
    <footer className="bg-[#0f172a] text-white relative">
      {/* Gradient line */}
      <div className="h-px bg-gradient-to-r from-[#667eea] via-[#f093fb] to-[#4facfe]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company info */}
          <div>
            <h3 className="text-xl font-bold font-[family-name:var(--font-sora)] mb-4">
              Web <span className="gradient-text">Threaders</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              We thread innovative digital solutions for businesses
              worldwide. From concept to launch, we bring your vision to life.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Portfolio", "Blog", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <Link
                      href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                      className="text-slate-400 text-sm hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-slate-400 text-sm hover:text-white transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail size={16} className="shrink-0 text-[#667eea]" />
                {COMPANY.email}
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone size={16} className="shrink-0 text-[#667eea]" />
                {COMPANY.phone}
              </li>
            </ul>

            <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-3">
              Newsletter
            </h4>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#667eea] transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="p-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-lg"
                aria-label="Subscribe"
              >
                <Send size={16} />
              </motion.button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-emerald-400 mt-2"
              >
                Subscribed successfully!
              </motion.p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Web Threaders. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
