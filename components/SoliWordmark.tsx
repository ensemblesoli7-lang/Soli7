import Image from "next/image";

/**
 * « Soli7 » façon logo, précédé d'un mot (« Ensemble », « Écrire à »…) :
 * clé de sol et 7 repris du logo, « oli » au milieu de la clé.
 * `light` : version claire pour fond sombre (images inversées), qui redevient
 * sombre au survol d'un parent `group`.
 */
export function SoliWordmark({ prefix, light = false }: { prefix: string; light?: boolean }) {
  const img = light ? "invert group-hover:invert-0 transition-[filter]" : "";

  return (
    <span className="flex items-start font-serif tracking-wide">
      {/* Le préfixe et « oli » : même taille et même décalage → même ligne de base */}
      <span className="mr-4 mt-[5px] text-[1.6rem] leading-none">{prefix}</span>
      <span className="flex items-start" aria-hidden="true">
        <Image src="/images/logo-cle-s.png" alt="" width={210} height={598} className={`h-11 w-auto ${img}`} />
        <span className="mt-[5px] text-[1.6rem] italic leading-none">oli</span>
        <Image
          src="/images/logo-sept.png"
          alt=""
          width={233}
          height={568}
          className={`ml-0.5 -mt-2 h-[42px] w-auto ${img}`}
        />
      </span>
    </span>
  );
}
