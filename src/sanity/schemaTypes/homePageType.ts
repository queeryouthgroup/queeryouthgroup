import { defineArrayMember, defineField, defineType } from 'sanity'

const localizedString = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      { name: 'en', title: 'English', type: 'string' },
      { name: 'ne', title: 'Nepali', type: 'string' },
    ],
  })

const localizedText = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      { name: 'en', title: 'English', type: 'text' },
      { name: 'ne', title: 'Nepali', type: 'text' },
    ],
  })

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'slideshowImages',
      title: 'Slideshow images',
      description: 'The 4 images shown in the slideshow at the top of the homepage.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
        }),
      ],
      validation: (Rule) => Rule.required().length(4),
    }),
    defineField({
      name: 'vision',
      title: 'Vision',
      type: 'object',
      fields: [localizedString('title', 'Title'), localizedText('content', 'Content')],
    }),
    defineField({
      name: 'mission',
      title: 'Mission',
      type: 'object',
      fields: [localizedString('title', 'Title'), localizedText('content', 'Content')],
    }),
    defineField({
      name: 'goals',
      title: 'Goals',
      type: 'object',
      fields: [
        localizedString('title', 'Title'),
        defineField({
          name: 'items',
          title: 'Goals',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'goalItem',
              fields: [localizedString('title', 'Title'), localizedText('content', 'Content')],
              preview: { select: { title: 'title.en', subtitle: 'title.ne' } },
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Home Page' }) },
})
