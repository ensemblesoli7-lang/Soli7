import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export const navLinks = [
  { href: "/#ensemble", label: "L'ensemble" },
  { href: "/#membres", label: "Membres" },
  { href: "/#evenements", label: "Événements" },
  { href: "/#ecouter", label: "Écouter" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/30 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          aria-label={`Ensemble ${site.name}`}
          className="flex items-start pt-2 font-serif tracking-wide"
        >
          {/* « Ensemble » et « oli » : même taille et même décalage → même ligne de base */}
          <span className="mr-4 mt-[5px] text-[1.6rem] leading-none">Ensemble</span>
          {/* « Soli7 » façon logo : clé de sol et 7 repris du logo, « oli » au milieu de la clé */}
          <span className="flex items-start" aria-hidden="true">
            <Image src="/images/logo-cle-s.png" alt="" width={210} height={598} className="h-11 w-auto" />
            <span className="mt-[5px] text-[1.6rem] italic leading-none">oli</span>
            <Image
              src="/images/logo-sept.png"
              alt=""
              width={233}
              height={568}
              className="ml-0.5 -mt-2 h-[42px] w-auto"
            />
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex gap-8 text-sm tracking-wide">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-burgundy">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <details className="group relative md:hidden">
          <summary className="cursor-pointer list-none px-2 py-1 text-sm tracking-wide [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Fermer</span>
          </summary>
          <nav
            aria-label="Navigation principale"
            className="absolute right-0 top-full mt-3 w-56 border border-gold/30 bg-ivory p-4 shadow-lg"
          >
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block py-1 hover:text-burgundy">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
