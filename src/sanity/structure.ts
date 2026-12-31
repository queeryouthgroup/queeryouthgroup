import type {StructureResolver} from 'sanity/structure'
import {apiVersion} from './env'

// https://www.sanity.io/docs/structure-builder-cheat-sheet

// Old "post" pages that were replaced by the Litigation and Events document types
const REPLACED_PAGE_SLUGS = [
  'litigation',
  'litigation-en',
  'litigation-ne',
  'events',
  'events-en',
  'events-ne',
]

// Every "post" page except the replaced ones
const PAGES_QUERY = `*[_type == "post" && !(slug.current in $replacedSlugs)] | order(title asc) {_id}`

// Types already shown in a section above, so they are left out of the list at the bottom
const TYPES_SHOWN_ABOVE = ['homePage', 'eventSlideshow', 'aboutPage', 'post', 'litigationCase', 'event', 'policyAdvocacy', 'awareness', 'dictionaryEntry', 'resource', 'languageWork', 'category', 'author']

export const structure: StructureResolver = (S, context) => {
  // The one Home Page document, opened directly instead of from a list
  const homePage = S.listItem()
    .title('Home Page')
    .id('homePage')
    .child(S.document().schemaType('homePage').documentId('homePage'))

  // The one Event Slideshow document, opened directly instead of from a list
  const eventSlideshow = S.listItem()
    .title('Event Slideshow')
    .id('eventSlideshow')
    .child(S.document().schemaType('eventSlideshow').documentId('eventSlideshow'))

  // The one About Page document, opened directly instead of from a list
  const aboutPage = S.listItem()
    .title('About Page')
    .id('aboutPage')
    .child(S.document().schemaType('aboutPage').documentId('aboutPage'))

  // One "post" page, opened by its id
  const postPage = (id: string) =>
    S.documentListItem()
      .id(id)
      .schemaType('post')
      .child(S.document().schemaType('post').documentId(id))

  const websitePages = S.listItem()
    .title('Website Pages')
    .child(async () => {
      const pages = await context
        .getClient({apiVersion})
        .fetch<{_id: string}[]>(
          PAGES_QUERY,
          {replacedSlugs: REPLACED_PAGE_SLUGS},
          {perspective: 'drafts'},
        )

      return S.list()
        .title('Website Pages')
        .items([
          homePage,
          eventSlideshow,
          aboutPage,
          S.documentTypeListItem('litigationCase').title('Litigation'),
          S.documentTypeListItem('event').title('Events'),
          S.documentTypeListItem('policyAdvocacy').title('Policy Advocacy'),
          S.documentTypeListItem('awareness').title('Awareness'),
          S.documentTypeListItem('dictionaryEntry').title('Dictionary'),
          S.documentTypeListItem('resource').title('Resource Creation and Knowledge Production'),
          S.documentTypeListItem('languageWork').title('Language Justice'),
          ...pages.map((page) => postPage(page._id)),
        ])
    })

  const blog = S.listItem()
    .title('Blog')
    .child(
      S.list()
        .title('Blog')
        .items([
          S.documentTypeListItem('blogPost').title('Blog Posts'),
          S.documentTypeListItem('category').title('Categories'),
          S.documentTypeListItem('author').title('Authors'),
        ]),
    )

  const everythingElse = S.documentTypeListItems().filter((item) => {
    const id = item.getId()
    return id !== undefined && !TYPES_SHOWN_ABOVE.includes(id)
  })

  return S.list()
    .title('Content')
    .items([websitePages, S.divider(), blog, S.divider(), ...everythingElse])
}
