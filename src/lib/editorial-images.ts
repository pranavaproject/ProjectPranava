export const EDITORIAL_IMAGES = {
  gita: {
    src: "/images/editorial/gita-kurukshetra.jpg",
    alt: "Minimalist indigo and gold illustration of Sri Krishna and Arjuna on a chariot at dawn in Kurukshetra",
  },
  ganesha: {
    src: "/images/editorial/ganesha-story.jpg",
    alt: "Minimalist indigo and gold illustration of Lord Ganesha framing a temple doorway with a lotus, lamp and modaka",
  },
  muruganAyyappa: {
    src: "/images/editorial/murugan-ayyappa.jpg",
    alt: "Minimalist indigo and gold illustration of six glowing lotuses on a forest pond beneath misty hill shrine steps",
  },
  vishnuLakshmi: {
    src: "/images/editorial/vishnu-lakshmi.jpg",
    alt: "Minimalist indigo and gold illustration of calm cosmic ocean waves with a blooming lotus, conch shell and crescent moon",
  },
  deviTemple: {
    src: "/images/editorial/devi-temple.jpg",
    alt: "Minimalist indigo and gold illustration of temple gopurams in morning mist with brass lamps and lotus pond",
  },
} as const;

const BLOG_IMAGE_MAP: Record<
  string,
  { src: string; alt: string }
> = {
  "how-lord-ganesha-was-born": EDITORIAL_IMAGES.ganesha,
  "shiva-parvati-divine-marriage-story": EDITORIAL_IMAGES.ganesha,
  "how-lord-murugan-was-born": EDITORIAL_IMAGES.muruganAyyappa,
  "how-lord-ayyappa-was-born": EDITORIAL_IMAGES.muruganAyyappa,
  "who-is-lord-vishnu-meaning-of-his-form": EDITORIAL_IMAGES.vishnuLakshmi,
  "lord-brahma-story-why-few-temples": EDITORIAL_IMAGES.vishnuLakshmi,
  "goddess-lakshmi-birth-from-ocean": EDITORIAL_IMAGES.vishnuLakshmi,
  "who-is-goddess-tara": EDITORIAL_IMAGES.deviTemple,
  "dasa-mahavidyas-ten-wisdom-goddesses": EDITORIAL_IMAGES.deviTemple,
  "goddess-kamakshi-kanchipuram-story": EDITORIAL_IMAGES.deviTemple,
  "goddess-meenakshi-story-madurai": EDITORIAL_IMAGES.deviTemple,
};

export function getBlogIllustration(slug: string): { src: string; alt: string } {
  return BLOG_IMAGE_MAP[slug] ?? EDITORIAL_IMAGES.deviTemple;
}
