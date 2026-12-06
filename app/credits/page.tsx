import type { Metadata } from "next";
import Link from "next/link";
import { site, type Photo } from "@/content/site";
import { formatEventDate } from "@/lib/events";

export const metadata: Metadata = {
  title: `Crédits photos — ${site.name}`,
};

type Credit = { label: string; photo: Photo };

/** Toutes les photos du site qui ont un crédit, avec l'endroit où elles apparaissent. */
function collectCredits(): Credit[] {
  const credits: Credit[] = [];
  if (site.groupPhoto?.credit) credits.push({ label: "Photo de l'ensemble", photo: site.groupPhoto });
  for (const event of site.events) {
    const where = [event.context, event.city, event.dateLabel ?? formatEventDate(event.date)]
      .filter(Boolean)
      .join(" — ");
    for (const photo of [event.thumbnail, event.photo, event.poster]) {
      if (photo?.credit) credits.push({ label: where, photo });
    }
  }
  return credits;
}

export default function CreditsPage() {
  const credits = collectCredits();

  return (
    <div className="px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-32">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm tracking-wide text-ink/70 hover:text-burgundy">
          ← Retour à l&apos;accueil
        </Link>

        <h1 className="mt-8 font-serif text-4xl italic text-burgundy">Crédits photos</h1>
        <div className="mt-2 h-px w-16 bg-gold" aria-hidden="true" />

        {credits.length > 0 && (
          <ul className="mt-8 divide-y divide-gold/30 border-y border-gold/30">
            {credits.map(({ label, photo }) => (
              <li key={photo.src} className="py-4">
                <p className="font-semibold first-letter:uppercase">{label}</p>
                <p className="text-sm text-ink/60">{photo.alt}</p>
                <p className="mt-1 text-sm">
                  {photo.creditUrl ? (
                    <a
                      href={photo.creditUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-gold underline-offset-2 hover:text-burgundy"
                    >
                      {photo.credit}
                    </a>
                  ) : (
                    photo.credit
                  )}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
