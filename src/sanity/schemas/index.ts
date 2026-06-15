import { type SchemaTypeDefinition } from "sanity"
import { companyInfo } from "./companyInfo"
import { timelineEvent } from "./timelineEvent"
import { product } from "./product"
import { newsArticle } from "./newsArticle"
import { jobListing } from "./jobListing"
import { advantage } from "./advantage"
import { certification } from "./certification"
import { gallery } from "./gallery"

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [companyInfo, timelineEvent, product, newsArticle, jobListing, advantage, certification, gallery],
}
