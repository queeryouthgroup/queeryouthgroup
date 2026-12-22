import { defineField, defineType } from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'introduction',
      title: 'Introduction',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'string' },
            { name: 'ne', title: 'Nepali', type: 'string' },
          ],
        }),
        defineField({
          name: 'body',
          title: 'Body',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'blockContent' },
            { name: 'ne', title: 'Nepali', type: 'blockContent' },
          ],
        }),
      ],
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'string' },
            { name: 'ne', title: 'Nepali', type: 'string' },
          ],
        }),
        defineField({
          name: 'body',
          title: 'Body',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'blockContent' },
            { name: 'ne', title: 'Nepali', type: 'blockContent' },
          ],
        }),
      ],
    }),
    defineField({
      name: 'history',
      title: 'History',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'string' },
            { name: 'ne', title: 'Nepali', type: 'string' },
          ],
        }),
        defineField({
          name: 'body',
          title: 'Body',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'blockContent' },
            { name: 'ne', title: 'Nepali', type: 'blockContent' },
          ],
        }),
      ],
    }),
    defineField({
      name: 'objective',
      title: 'Objective',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'string' },
            { name: 'ne', title: 'Nepali', type: 'string' },
          ],
        }),
        defineField({
          name: 'body',
          title: 'Body',
          type: 'object',
          fields: [
            { name: 'en', title: 'English', type: 'blockContent' },
            { name: 'ne', title: 'Nepali', type: 'blockContent' },
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'About Page' }) },
})
