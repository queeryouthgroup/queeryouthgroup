import { DocumentsIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const resourceType = defineType({
  name: 'resource',
  title: 'Resource Creation and Knowledge Production',
  type: 'document',
  icon: DocumentsIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'language',
      type: 'string',
      options: {
        list: [
          { title: 'English', value: 'en' },
          { title: 'Nepali', value: 'ne' },
        ],
        layout: 'radio',
      },
      initialValue: 'en',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'kind',
      type: 'string',
      options: {
        list: [
          { title: 'Report', value: 'report' },
          { title: 'Research paper', value: 'researchPaper' },
          { title: 'Toolkit', value: 'toolkit' },
          { title: 'Guide', value: 'guide' },
          { title: 'Factsheet', value: 'factsheet' },
          { title: 'Briefing', value: 'briefing' },
        ],
      },
    }),
    defineField({ name: 'publishedAt', title: 'Published at', type: 'date' }),
    defineField({
      name: 'authors',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'partners',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
    defineField({ name: 'body', type: 'blockContent' }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'document',
      type: 'object',
      description: 'Fill in one. If both are filled, the link is used and the file is the fallback.',
      fields: [
        { name: 'link', type: 'url' },
        { name: 'file', type: 'file' },
      ],
      validation: (Rule) =>
        Rule.custom((value: { link?: string; file?: { asset?: unknown } } | undefined) => {
          if (value?.link && value?.file?.asset) {
            return 'Only one is used: the link. Remove the file, or the link if the file should be shown.'
          }
          return true
        }).warning(),
    }),
    defineField({ name: 'pageCount', title: 'Page count', type: 'number' }),
    defineField({ name: 'licence', type: 'string' }),
    defineField({ name: 'citation', type: 'text', rows: 3 }),
    defineField({
      name: 'topics',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'language' } },
})
