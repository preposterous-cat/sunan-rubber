export const companyInfoQuery = `*[_type == "companyInfo"][0]{
  name,
  tagline,
  description,
  aboutShort,
  vision,
  mission,
  phone,
  email,
  headOffice,
  factory,
  stats
}`

export const timelineEventsQuery = `*[_type == "timelineEvent"] | order(@.order asc, year asc){
  year,
  title,
  description,
  "image": image.asset->url
}`

export const productsQuery = `*[_type == "product"] | order(@.order asc){
  name,
  "slug": slug.current,
  description,
  "image": image.asset->url,
  specs
}`

export const newsArticlesQuery = `*[_type == "newsArticle"] | order(date desc){
  title,
  "slug": slug.current,
  date,
  excerpt,
  "image": image.asset->url,
  category
}`

export const newsArticleBySlugQuery = `*[_type == "newsArticle" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  date,
  excerpt,
  content,
  "image": image.asset->url,
  category
}`

export const newsArticleSlugsQuery = `*[_type == "newsArticle" && defined(slug.current)]{
  "slug": slug.current
}`

export const jobsQuery = `*[_type == "jobListing" && isActive == true] | order(@.order asc){
  title,
  location,
  type,
  description,
  requirements
}`

export const advantagesQuery = `*[_type == "advantage"] | order(@.order asc){
  title,
  description
}`

export const certificationsQuery = `*[_type == "certification"] | order(@.order asc){
  title,
  issuer,
  description,
  "logo": logo.asset->url,
  year,
  category
}`

export const galleryQuery = `*[_type == "gallery"] | order(@.order asc){
  title,
  "image": image.asset->url,
  category
}`
