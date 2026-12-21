"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import SectionTitle from "./sectionTitle";
import { LinkedInIcon, WhatsAppIcon } from "./brandIcons";
import { contact, profile } from "../data/portfolio";

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration: 0.6, ease: "easeOut" },
});

const infos = [
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: contact.email && `mailto:${contact.email}`,
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: contact.phone,
    href: contact.phone && `tel:${contact.phone.replace(/\s/g, "")}`,
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    // Affiche "linkedin.com/in/ton-profil" plutôt que le lien complet
    value: contact.linkedin?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    href: contact.linkedin,
    external: true,
  },
  { icon: MapPin, label: "Localisation", value: contact.location },
].filter((info) => info.value);

// Lien wa.me : numéro en chiffres uniquement (avec indicatif) + message prérempli
const whatsappUrl =
  contact.whatsapp &&
  `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    contact.whatsappMessage ?? ""
  )}`;

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionTitle
          subtitle="Contact"
          title={
            <>
              Travaillons ensemble<span className="text-accent-rose">.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          {/* Coordonnées */}
          <div>
            <motion.h3 {...inView()} className="text-2xl font-semibold text-ink">
              Discutons de votre projet
            </motion.h3>
            <motion.p {...inView(0.1)} className="mt-4 text-sm leading-7 text-ink-muted sm:text-base">
              {contact.intro}
            </motion.p>

            <div className="mt-8 space-y-4">
              {infos.map((info, i) => {
                const Icon = info.icon;
                const Wrapper = info.href ? "a" : "div";
                const isRose = i % 2 === 1;
                return (
                  <motion.div key={info.label} {...inView(0.15 + i * 0.08)}>
                    <Wrapper
                      {...(info.href ? { href: info.href } : {})}
                      {...(info.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`group flex items-center gap-4 border border-ink/8 bg-white p-5 shadow-sm shadow-ink/4 transition-all ${
                        isRose ? "hover:border-rose-light" : "hover:border-sage-light"
                      }`}
                    >
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center transition-colors ${
                          isRose
                            ? "bg-rose-soft text-accent-rose-dark group-hover:bg-accent-rose group-hover:text-white"
                            : "bg-sage-soft text-accent-green group-hover:bg-accent-green group-hover:text-white"
                        }`}
                      >
                        <Icon size={20} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-widest text-ink-soft">
                          {info.label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-medium text-ink sm:text-base">
                          {info.value}
                        </span>
                      </span>
                    </Wrapper>
                  </motion.div>
                );
              })}
            </div>

            {whatsappUrl && (
              <motion.a
                {...inView(0.15 + infos.length * 0.08)}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-3 bg-[#25D366] px-6 py-4 text-sm font-semibold text-[#0b2e1a] shadow-sm transition-colors hover:bg-[#1ebe5b]"
              >
                <WhatsAppIcon size={22} />
                Discuter sur WhatsApp
              </motion.a>
            )}
          </div>

          {/* Formulaire */}
          <motion.div {...inView(0.2)}>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Formulaire ---------- */

const fieldClass =
  "w-full border border-ink/12 bg-surface px-4 py-3.5 text-sm text-ink placeholder:text-ink-soft outline-none transition-colors focus:border-accent-green focus:bg-white";

function ContactForm() {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Sans clé Web3Forms : on ouvre la messagerie du visiteur avec le message prérempli.
    if (!contact.web3formsKey) {
      const subject = encodeURIComponent(data.subject || `Message de ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      window.location.assign(`mailto:${contact.email}?subject=${subject}&body=${body}`);
      return;
    }

    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: contact.web3formsKey,
          from_name: `Portfolio ${profile.firstName}`,
          ...data,
          subject: data.subject || `Nouveau message de ${data.name}`,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      toast.success("Merci ! Votre message a bien été envoyé.", {
        description: "Je vous répondrai dans les plus brefs délais.",
      });
      form.reset();
    } catch {
      toast.error("Une erreur est survenue.", {
        description: "Réessayez ou écrivez-moi directement par email.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-ink/8 bg-white p-6 shadow-sm shadow-ink/4 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom complet" htmlFor="name">
          <input id="name" name="name" required placeholder="Votre nom" className={fieldClass} />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="vous@exemple.com"
            className={fieldClass}
          />
        </Field>
      </div>

      <Field label="Sujet" htmlFor="subject" className="mt-5">
        <input id="subject" name="subject" placeholder="Objet de votre message" className={fieldClass} />
      </Field>

      <Field label="Message" htmlFor="message" className="mt-5">
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Parlez-moi de votre projet…"
          className={`${fieldClass} resize-none`}
        />
      </Field>

      {/* Champ anti-spam invisible (Web3Forms) */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <button
        type="submit"
        disabled={sending}
        className="mt-8 inline-flex cursor-pointer items-center justify-center gap-2.5 bg-accent-green px-8 py-4 text-sm font-medium text-white shadow-sm shadow-accent-green/20 transition-colors hover:bg-accent-green-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        {sending ? "Envoi en cours…" : "Envoyer le message"}
      </button>
    </form>
  );
}

function Field({ label, htmlFor, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
