import Image from "next/image";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="flex min-h-svh items-center justify-center px-4 pt-[72px] text-center sm:px-6">
      <div className="max-w-3xl">
        <p className="eyebrow text-sm sm:text-base">{site.tagline}</p>
        {/* Le logo tient lieu de titre ; le h1 reste pour le référencement et les lecteurs d'écran */}
        <h1 className="sr-only">{site.name}</h1>
        <Image
          src="/images/logo-soli7.png"
          alt=""
          width={800}
          height={816}
          priority
          className="mx-auto mt-6 w-72 sm:w-96"
        />
        <div className="mx-auto my-8 h-px w-24 bg-gold" aria-hidden="true" />
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-ink/75">
          {site.description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#evenements" className="btn-primary">
            Prochains événements
          </a>
          <a href="#contact" className="btn-secondary">
            Nous contacter
          </a>
        </div>
      </div>
    </section>
  );
}
