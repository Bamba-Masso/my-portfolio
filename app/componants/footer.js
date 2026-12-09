import { cacheLife } from "next/cache";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { LinkedInIcon, WhatsAppIcon } from "./brandIcons";
import { contact, navLinks, profile } from "../data/portfolio";

// Avec Cache Components, new Date() doit être lu dans une fonction mise en cache.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();
  const fullName = `${profile.firstName} ${profile.lastName}`;

  const infos = [
    { icon: Mail, value: contact.email, href: contact.email && `mailto:${contact.email}` },
    {
      icon: Phone,
      value: contact.phone,
      href: contact.phone && `tel:${contact.phone.replace(/\s/g, "")}`,
    },
    {
      icon: WhatsAppIcon,
      value: contact.whatsapp && "Discuter sur WhatsApp",
      href:
        contact.whatsapp &&
        `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
          contact.whatsappMessage ?? ""
        )}`,
      external: true,
    },
    {
      icon: LinkedInIcon,
      value: contact.linkedin && "LinkedIn",
      href: contact.linkedin,
      external: true,
    },
    { icon: MapPin, value: contact.location },
  ].filter((info) => info.value);

  return (
    <footer className="w-full border-t border-white/10 bg-[#0c0c0c]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr] lg:px-12">
        {/* Marque */}
        <div>
          <a href="#home" className="flex w-fit items-center gap-2 text-2xl font-semibold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent-green text-lg font-bold">
              {profile.firstName.charAt(0)}
            </span>
            {profile.firstName}
          </a>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
            {profile.role[0]}, je conçois des applications web et mobiles fiables, de
            l&apos;interface jusqu&apos;à l&apos;API.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Pied de page">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Navigation</h3>
          <span className="mt-3 block h-0.5 w-8 bg-accent-green" />
          <ul className="mt-6 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-white/55 transition-colors hover:text-accent-green"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Contact</h3>
          <span className="mt-3 block h-0.5 w-8 bg-accent-green" />
          <ul className="mt-6 space-y-4">
            {infos.map(({ icon: Icon, value, href, external }) => {
              const content = (
                <>
                  <Icon size={16} className="shrink-0 text-accent-green" />
                  <span className="break-all">{value}</span>
                </>
              );
              return (
                <li key={value}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-3 text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {content}
                    </a>
                  ) : (
                    <span className="flex items-center gap-3 text-sm text-white/55">{content}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Barre du bas */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row lg:px-12">
          <p className="text-center text-xs text-white/40 sm:text-left">
            © {year} {fullName}. Tous droits réservés.
          </p>
          <a
            href="#home"
            aria-label="Retour en haut de la page"
            className="group flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-accent-green"
          >
            Retour en haut
            <span className="flex h-9 w-9 items-center justify-center bg-accent-green text-white transition-transform group-hover:-translate-y-1">
              <ArrowUp size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
