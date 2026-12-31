import { type SchemaTypeDefinition } from 'sanity'

import { blockContentType } from './blockContentType'
import { categoryType } from './categoryType'
import { postType } from './postType'
import { blogPostType } from './blogPostType'
import { authorType } from './authorType'
import { galleryImageType } from './galleryImageType'
import { litigationCaseType } from './litigationCaseType'
import { eventType } from './eventType'
import { homePageType } from './homePageType'
import { eventSlideshowType } from './eventSlideshowType'
import { aboutPageType } from './aboutPageType'
import { personType } from './personType'
import { positionType } from './positionType'
import { policyAdvocacyType } from './policyAdvocacyType'
import { dictionaryEntryType } from './dictionaryEntryType'
import { resourceType } from './resourceType'
import { languageWorkType } from './languageWorkType'
import { awarenessType } from './awarenessType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType, 
    categoryType, 
    postType, 
    blogPostType, 
    authorType, 
    galleryImageType,
    litigationCaseType,
    eventType,
    homePageType,
    eventSlideshowType,
    aboutPageType,
    personType,
    positionType,
    policyAdvocacyType,
    dictionaryEntryType,
    resourceType,
    languageWorkType,
    awarenessType
  ],
}
