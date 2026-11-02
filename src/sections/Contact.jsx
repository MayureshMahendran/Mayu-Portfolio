import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import profile from '../data/profile';
import socialLinks from '../data/socialLinks';
import SectionTitle from '../components/SectionTitle';
import SocialLinks from '../components/SocialLinks';
import Button from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Build mailto link so the email client opens with the prefilled message
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    // Open user's email client
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 6000);
  };

  return (
    <section id="contact" className="relative py-20 bg-[#070d1b]">
      <SectionTitle title="Contact" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-6 bg-[#101624] border border-[#161e30] rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-[#fdfeff] mb-2">
              Just say Hello
            </h3>
            <p className="text-xs sm:text-sm text-[#8c92a2] mb-6">
              Send me a message and I will get back to you promptly.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-[#fec544]/10 border border-[#fec544]/30 flex items-center gap-3 text-[#fec544] text-sm animate-fade-in">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  Thank you! Opening your email client to send the message directly to {profile.email}.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs uppercase font-mono text-[#a9adb8] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#070d1b] border border-[#1a2337] text-[#fdfeff] placeholder-[#555d6e] text-sm focus:outline-none focus:border-[#fec544] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs uppercase font-mono text-[#a9adb8] mb-1">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#070d1b] border border-[#1a2337] text-[#fdfeff] placeholder-[#555d6e] text-sm focus:outline-none focus:border-[#fec544] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs uppercase font-mono text-[#a9adb8] mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject / Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-[#070d1b] border border-[#1a2337] text-[#fdfeff] placeholder-[#555d6e] text-sm focus:outline-none focus:border-[#fec544] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase font-mono text-[#a9adb8] mb-1">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full px-4 py-3 rounded-xl bg-[#070d1b] border border-[#1a2337] text-[#fdfeff] placeholder-[#555d6e] text-sm focus:outline-none focus:border-[#fec544] transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  icon={Send}
                  className="w-full sm:w-auto"
                >
                  Send Message
                </Button>
              </div>
            </form>
          </div>

          {/* Right Column: Contact Info Cards & Social Links */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-[#fdfeff] mb-3">
                Contact Info
              </h3>
              <p className="text-sm text-[#a9adb8] leading-relaxed mb-8">
                Available for freelance web development, full-stack application engineering, and business systems integration. Let's discuss your next project!
              </p>

              {/* Info Cards (Davis style) */}
              <div className="space-y-4 mb-8">
                {/* Email card */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#101624] border border-[#161e30] transition-colors hover:border-[#fec544]/40">
                  <div className="w-12 h-12 rounded-xl bg-[#070d1b] border border-[#1e2a42] text-[#fec544] flex items-center justify-center shrink-0 shadow-md">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono text-[#7c8394] m-0">
                      Email
                    </h4>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-[#fdfeff] hover:text-[#fec544] transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* Phone card */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#101624] border border-[#161e30] transition-colors hover:border-[#fec544]/40">
                  <div className="w-12 h-12 rounded-xl bg-[#070d1b] border border-[#1e2a42] text-[#fec544] flex items-center justify-center shrink-0 shadow-md">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono text-[#7c8394] m-0">
                      Phone / WhatsApp
                    </h4>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-[#fdfeff] hover:text-[#fec544] transition-colors"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                {/* Address card */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#101624] border border-[#161e30] transition-colors hover:border-[#fec544]/40">
                  <div className="w-12 h-12 rounded-xl bg-[#070d1b] border border-[#1e2a42] text-[#fec544] flex items-center justify-center shrink-0 shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono text-[#7c8394] m-0">
                      Location
                    </h4>
                    <span className="text-sm font-semibold text-[#fdfeff]">
                      {profile.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social connection */}
            <div className="p-6 rounded-2xl bg-[#101624] border border-[#161e30]">
              <h4 className="text-sm font-semibold text-[#fdfeff] mb-1">
                Visit my social profile and get connected
              </h4>
              <p className="text-xs text-[#7e8596] mb-4">
                Connect with me on LinkedIn and check out my code on GitHub.
              </p>
              <SocialLinks links={socialLinks} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
