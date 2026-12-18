import type {StructureResolver} from 'sanity/structure'
import {apiVersion} from './env'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      // Website pages
      S.listItem()
        .title('Website Pages')
        .child(async () => {
          // All pages except the old litigation and events posts
          const pages = await context
            .getClient({apiVersion})
            .fetch<{_id: string}[]>(
              `*[_type == "post" && !(slug.current in ["litigation", "litigation-en", "litigation-ne", "events", "events-en", "events-ne"])] | order(title asc) {_id}`,
              {},
              {perspective: 'drafts'},
            )

          return S.list()
            .title('Website Pages')
            .items([
              S.documentTypeListItem('litigationCase').title('Litigation'),
              S.documentTypeListItem('event').title('Events'),
              ...pages.map((page) =>
                S.documentListItem()
                  .id(page._id)
                  .schemaType('post')
                  .child(S.document().schemaType('post').documentId(page._id)),
              ),
            ])
        }),

      S.divider(),

      // Blog posts
      S.listItem()
        .title('Blog')
        .child(
          S.list()
            .title('Blog')
            .items([
              S.documentTypeListItem('blogPost').title('Blog Posts'),
              S.documentTypeListItem('category').title('Categories'),
              S.documentTypeListItem('author').title('Authors'),
            ])
        ),

      S.divider(),

      // Everything else
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          !['post', 'category', 'author', 'litigationCase', 'event'].includes(item.getId()!),
      ),
    ])