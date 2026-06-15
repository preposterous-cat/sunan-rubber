export interface StatItem {
  value: string
  unit: string
  label: string
  description: string
}

export interface Product {
  id: string
  name: string
  description: string
  image: string
  specs: string[]
  slug: string
}

export interface Advantage {
  title: string
  description: string
}

export interface TimelineEvent {
  year: number
  title: string
  description: string
  image: string
}

export interface NewsItem {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
  image: string
  category: string
}

export interface Job {
  id: string
  title: string
  location: string
  type: string
  description: string
  requirements: string[]
}

export interface Certification {
  title: string
  issuer: string
  description: string
  logo: string
  year: number
  category: string
}

export interface GalleryItem {
  title: string
  image: string
  category: string
}

export interface CompanyInfo {
  name: string
  tagline: string
  description: string
  aboutShort: string
  vision: string
  mission: string[]
  phone: string
  email: string
  headOffice: {
    title: string
    address: string
    city: string
    country: string
  }
  factory: {
    title: string
    address: string
    city: string
    province: string
    country: string
  }
  stats: StatItem[]
}
