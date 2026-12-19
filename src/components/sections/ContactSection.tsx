"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { profileData } from "@/data/profile";
import { socialLinksData } from "@/data/social-links";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/IconMap";
import { Reveal } from "@/components/animations/MotionPrimitives";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback handled by mailto link
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const mailtoComposeHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    formState.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  return (
    <SectionContainer id="contact" surface="navy" withTopBorder withGrid>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Direct Contact & Links */}
        <div className="lg:col-span-6">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
              {profileData.contact.eyebrow}
            </p>

            <h2 className="type-h1 text-ink-inverse">
              {profileData.contact.heading}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-inverse sm:text-[1.0625rem]">
              {profileData.contact.description}
            </p>

            {/* Primary Email & Phone Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={`mailto:${profileData.email}`}
                variant="inverse"
                size="lg"
                className="max-w-full"
              >
                <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="truncate">{profileData.email}</span>
              </ButtonLink>

              <Button
                type="button"
                variant="inverse-outline"
                size="lg"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-mint" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </Button>

              {profileData.phone && (
                <ButtonLink
                  href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                  variant="inverse-outline"
                  size="lg"
                >
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{profileData.phone}</span>
                </ButtonLink>
              )}

              {profileData.resumeUrl && (
                <ButtonLink
                  href={profileData.resumeUrl}
                  external
                  variant="inverse-outline"
                  size="lg"
                >
                  <Download className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{profileData.resumeLabel ?? "Resume"}</span>
                </ButtonLink>
              )}
            </div>

            <p className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-muted-inverse">
              <MapPin className="h-3.5 w-3.5 text-mint" strokeWidth={1.75} aria-hidden="true" />
              <span>{profileData.locationLabel}</span>
            </p>

            {/* Social Links Grid */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {socialLinksData.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-hairline-dark bg-navy-elevated px-4 py-3.5 transition-colors hover:border-electric"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-mint transition-colors group-hover:bg-electric group-hover:text-white">
                      <SocialIcon name={item.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-inverse">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-xs text-muted-inverse">
                        {item.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-inverse transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right Column: Clean Contact Form */}
        {profileData.contact.formEnabled && (
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-hairline-dark bg-navy-elevated p-6 sm:p-8">
                <div className="mb-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
                    Direct Message
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink-inverse">
                    Send an inquiry
                  </h3>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    className="rounded-xl border border-mint/40 bg-mint/10 p-6 text-ink-inverse"
                  >
                    <p className="font-display text-base font-semibold text-mint">
                      Message draft ready
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-inverse">
                      Open your email client with the pre-filled message, or send
                      directly to{" "}
                      <span className="font-mono text-ink-inverse">
                        {profileData.email}
                      </span>
                      .
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <ButtonLink href={mailtoComposeHref} variant="inverse" size="sm">
                        <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </ButtonLink>
                      <Button
                        type="button"
                        variant="inverse-outline"
                        size="sm"
                        onClick={() => {
                          setSubmitted(false);
                          setFormState({ name: "", email: "", subject: "", message: "" });
                        }}
                      >
                        Send Another
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-xs text-muted-inverse"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, name: e.target.value }))
                          }
                          placeholder="Your name"
                          className="w-full rounded-xl border border-hairline-dark bg-navy px-4 py-3 text-sm text-ink-inverse placeholder:text-muted-inverse/55 focus:border-electric focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-xs text-muted-inverse"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, email: e.target.value }))
                          }
                          placeholder="you@domain.com"
                          className="w-full rounded-xl border border-hairline-dark bg-navy px-4 py-3 text-sm text-ink-inverse placeholder:text-muted-inverse/55 focus:border-electric focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block font-mono text-xs text-muted-inverse"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={formState.subject}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, subject: e.target.value }))
                        }
                        placeholder="Role, project, or collaboration"
                        className="w-full rounded-xl border border-hairline-dark bg-navy px-4 py-3 text-sm text-ink-inverse placeholder:text-muted-inverse/55 focus:border-electric focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-xs text-muted-inverse"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, message: e.target.value }))
                        }
                        placeholder="Share details about your inquiry..."
                        className="w-full resize-y rounded-xl border border-hairline-dark bg-navy px-4 py-3 text-sm text-ink-inverse placeholder:text-muted-inverse/55 focus:border-electric focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <Button type="submit" variant="inverse" size="lg" className="w-full sm:w-auto">
                        <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        <span>Prepare Message</span>
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
