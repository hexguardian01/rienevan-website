import collections from './collections.json'
import products from './products.json'
import siteContent from './siteContent.json'
import type { Collection, Product, SiteContent } from '../types'

export const getProducts = (): Product[] => products as Product[]

export const getProductBySlug = (slug: string): Product | undefined =>
  getProducts().find((product) => product.slug === slug)

export const getCollections = (): Collection[] => collections as Collection[]

export const getSiteContent = (): SiteContent => siteContent as SiteContent
