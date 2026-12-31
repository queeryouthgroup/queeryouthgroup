import { TranslateIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const languageWorkType = defineType({
  name: 'languageWork',
  title: 'Language Justice',
  type: 'document',
  icon: TranslateIcon,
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
          { title: 'Dictionary', value: 'dictionary' },
          { title: 'Glossary', value: 'glossary' },
          { title: 'Booklet', value: 'booklet' },
          { title: 'Terminology submission', value: 'terminologySubmission' },
          { title: 'Style guide', value: 'styleGuide' },
        ],
      },
    }),
    defineField({ name: 'publishedAt', title: 'Published at', type: 'date' }),
    defineField({
      name: 'languagesCovered',
      title: 'Languages covered',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({ name: 'termCount', title: 'Term count', type: 'number' }),
    defineField({
      name: 'editors',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'contributors',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'addressedTo',
      title: 'Addressed to',
      description: 'For submissions: the body it went to, such as the Language Commission.',
      type: 'string',
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [
          { title: 'Submitted', value: 'submitted' },
          { title: 'Adopted', value: 'adopted' },
          { title: 'Rejected', value: 'rejected' },
        ],
      },
    }),
    defineField({ name: 'outcome', type: 'text', rows: 3 }),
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
    defineField({ name: 'licence', type: 'string' }),
    defineField({ name: 'citation', type: 'text', rows: 3 }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
    defineField({ name: 'body', type: 'blockContent' }),
  ],
  preview: { select: { title: 'title', subtitle: 'language' } },
})
