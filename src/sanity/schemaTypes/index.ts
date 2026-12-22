import { type SchemaTypeDefinition } from 'sanity'

import { blockContentType } from './blockContentType'
import { categoryType } from './categoryType'
import { postType } from './postType'
import { blogPostType } from './blogPostType'
import { authorType } from './authorType'
import { memberType } from './memberType'
import { teamPageType } from './teamType'
import { galleryImageType } from './galleryImageType'
import { litigationCaseType } from './litigationCaseType'
import { eventType } from './eventType'
import { homePageType } from './homePageType'
import { aboutPageType } from './aboutPageType'
import { personType } from './personType'
import { positionType } from './positionType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType, 
    categoryType, 
    postType, 
    blogPostType, 
    authorType, 
    memberType, 
    teamPageType, 
    galleryImageType,
    litigationCaseType,
    eventType,
    homePageType,
    aboutPageType,
    personType,
    positionType
  ],
}
