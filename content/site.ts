// Tout le contenu du site est ici. Les valeurs actuelles sont provisoires.
// Pour les photos : déposer le fichier dans public/images/ et indiquer
// son chemin, par exemple "/images/groupe.jpg".

export type Role =
  | "Soprano"
  | "Mezzo-soprano"
  | "Alto"
  | "Contre-ténor"
  | "Ténor"
  | "Baryton"
  | "Basse"
  | "Piano"
  | "Clavier";

export type Member = {
  name: string;
  role: Role;
};

export type Work = {
  title: string;
  composer: string;
};

export type Photo = {
  src: string;
  alt: string;
  /** Point de cadrage quand l'image est recadrée, ex. "30% center" (centré par défaut) */
  focus?: string;
  /** Crédit listé sur la page « Crédits photos », ex. « Binche, CC BY-SA 3.0, via Wikimedia Commons » */
  credit?: string;
  /** Lien du crédit (page de la photo ou de la licence) */
  creditUrl?: string;
};

/** Photo ou courte vidéo (MP4, quelques Mo maximum) d'un événement */
export type GalleryItem =
  | { type: "photo"; src: string; alt: string }
  | { type: "video"; src: string; alt: string };

export type SoliEvent = {
  /** Format AAAA-MM-JJ */
  date: string;
  /** Texte affiché à la place de la date, ex. « Prochainement » (la date sert toujours au tri) */
  dateLabel?: string;
  /** Format HH:MM, optionnel */
  time?: string;
  /** "public" : ouvert à tous — "private" : prestation privée */
  access: "public" | "private";
  /** Ex. « Concert de Noël », « Mariage », « Réception d'entreprise » */
  context: string;
  /** Lieu et ville : optionnels tant qu'ils ne sont pas confirmés */
  venue?: string;
  city?: string;
  works: Work[];
  /** Compositeurs au programme, quand le détail des œuvres n'est pas connu */
  composers?: string[];
  /** Miniature de la carte d'accueil — à défaut : affiche, 1re photo de la galerie, photo du lieu */
  thumbnail?: Photo;
  /** Photo du lieu */
  photo?: Photo;
  /** Affiche de l'événement, affichée en entier */
  poster?: Photo;
  /** Photos et courtes vidéos de l'événement */
  gallery?: GalleryItem[];
  /** Lien billetterie ou réservation, affiché seulement pour un événement public */
  ticketUrl?: string;
  /** Info pratique, ex. « Entrée libre » */
  note?: string;
};

export type Media = {
  title: string;
  /** Identifiant de la vidéo YouTube (la partie après « v= » dans l'URL) */
  youtubeId: string;
};

export type Social = {
  label: string;
  url: string;
};

export const site = {
  name: "Soli7",
  tagline: "Ensemble vocal lyrique",
  description:
    "Soli7 réunit six voix lyriques accompagnées d'une pianiste, autour d'un répertoire allant de l'opéra à la mélodie, de l'air sacré au contemporain.",
  email: "contact@ensemble-soli7.fr",

  about: [
    "Soli7 est un ensemble de six chanteurs lyriques et d'une pianiste, né de l'envie de partager le plaisir de chanter.",
    "Des airs d'opéra aux pièces sacrées, en solo, en duo ou en tutti, l'ensemble construit des programmes sur mesure, en concert ou lors d'événements privés.",
  ],

  groupPhoto: {
    src: "/images/groupe-2026-11-v2.jpg",
    alt: "Les six chanteurs et la pianiste de l'ensemble Soli7, réunis et souriants",
  } as Photo | undefined,

  members: [
    { name: "Stéphanie Chenot", role: "Soprano" },
    { name: "Isabelle Nel", role: "Soprano" },
    { name: "Alexandra Boutrolle", role: "Mezzo-soprano" },
    { name: "Caroline Dessaint", role: "Mezzo-soprano" },
    { name: "Didier Mauger", role: "Ténor" },
    { name: "Antoine Payen De La Garanderie", role: "Basse" },
    { name: "Marie-Marguerite Nifle", role: "Clavier" },
  ] satisfies Member[],

  events: [
    {
      date: "2026-12-20",
      dateLabel: "Prochainement",
      access: "private",
      context: "Concert",
      venue: "EHPAD Le Grand Clos",
      city: "Le Plessis-Bouchard",
      thumbnail: {
        src: "/images/evenements/2026-12-20-le-plessis-bouchard/salon-grand-clos.jpg",
        alt: "Le salon de l'EHPAD Le Grand Clos, avec son piano à queue et sa cheminée",
        focus: "20% center",
      },
      works: [],
    },
    {
      date: "2026-11-28",
      time: "15:00",
      access: "private",
      context: "Concert vocal — Musique sacrée, opéra, mélodie",
      venue: "Fondation d'Aligre et Marie-Thérèse, Ancienne Abbaye de Josaphat",
      city: "Lèves",
      works: [],
      composers: [
        "Bach",
        "Chausson",
        "Duruflé",
        "Fauré",
        "Haendel",
        "Haydn",
        "Pärt",
        "Poulenc",
        "Puccini",
        "Rutter",
        "Whitacre",
      ],
      thumbnail: {
        src: "/images/evenements/2026-11-28-leves/chapelle-josaphat.jpg",
        alt: "La chapelle de l'Ancienne Abbaye de Josaphat à Lèves",
        focus: "63% center",
      },
      poster: {
        src: "/images/evenements/2026-11-28-leves/affiche.jpg",
        alt: "Affiche du concert de musique sacrée de Soli7, samedi 28 novembre 2026 à 15h, chapelle de la Fondation d'Aligre à Lèves : compositeurs au programme et artistes",
      },
      gallery: [
        {
          type: "photo",
          src: "/images/evenements/2026-11-28-leves/selfie-ensemble-v2.jpg",
          alt: "Selfie de l'ensemble Soli7, tout sourire, après le concert",
        },
        {
          type: "photo",
          src: "/images/evenements/2026-11-28-leves/ensemble-chapelle-v2.jpg",
          alt: "Les sept membres de Soli7 réunis devant le chœur de la chapelle",
        },
      ],
    },
    {
      date: "2026-03-22",
      time: "16:30",
      access: "public",
      context: "Concert de musique sacrée",
      venue: "Église Saint-Philippe-Saint-Jacques, place de la Mairie",
      city: "Châtillon",
      works: [],
      composers: [
        "Bach",
        "Duruflé",
        "Fauré",
        "Pärt",
        "Pergolèse",
        "Poulenc",
        "Puccini",
        "Rossini",
        "Rutter",
        "Tavener",
        "Verdi",
      ],
      note: "Entrée libre",
      thumbnail: {
        src: "/images/evenements/2026-03-22-chatillon/eglise-place.jpg",
        alt: "L'église Saint-Philippe-Saint-Jacques de Châtillon",
        focus: "center 25%",
        credit: "Binche, CC BY-SA 3.0, via Wikimedia Commons",
        creditUrl:
          "https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Philippe-et-Saint-Jacques_-_Ch%C3%A2tillon_-_Haut-de-Seine_%E2%80%93_France_%E2%80%93_M%C3%A9rim%C3%A9e_PA00088090_(12).jpg",
      },
      gallery: [
        {
          type: "photo",
          src: "/images/evenements/2026-03-22-chatillon/ensemble-1.jpg",
          alt: "Soli7 en concert dans le chœur de l'église Saint-Philippe-Saint-Jacques de Châtillon",
        },
        {
          type: "photo",
          src: "/images/evenements/2026-03-22-chatillon/ensemble-2.jpg",
          alt: "Le salut final des artistes de Soli7, main dans la main, devant le public",
        },
      ],
    },
  ] satisfies SoliEvent[] as SoliEvent[],

  media: [] as Media[],

  /** Lien vers un profil Spotify, SoundCloud, etc. — optionnel */
  listenUrl: undefined as Social | undefined,

  socials: [] as Social[],
};
