export type Product = {
  id: string
  slug: string
  name: string
  colorway: string
  price: number
  shortDescription: string
  description: string
  sizes: string[]
  tags: string[]
  images: string[]
}

export type Collection = {
  id: string
  title: string
  cta: string
  productIds: string[]
}

export type SiteContent = {
  hero: {
    eyebrow: string
    title: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
  }
  aboutPreview: {
    title: string
    body: string
  }
  footer: {
    tagline: string
    links: { label: string; to: string }[]
    socials: { label: string; href: string }[]
  }
}
