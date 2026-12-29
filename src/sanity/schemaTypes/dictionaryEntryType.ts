import { BookIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const dictionaryEntryType = defineType({
  name: 'dictionaryEntry',
  title: 'Dictionary',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'word',
      title: 'Word',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'ne', title: 'Nepali', type: 'string', validation: (Rule) => Rule.required() },
      ],
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'word.en', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'definition',
      title: 'Definition',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text', validation: (Rule) => Rule.required() },
        { name: 'ne', title: 'Nepali', type: 'text', validation: (Rule) => Rule.required() },
      ],
    }),
    defineField({
      name: 'etymology',
      title: 'Etymology',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text' },
        { name: 'ne', title: 'Nepali', type: 'text' },
      ],
    }),
    defineField({
      name: 'explanation',
      title: 'Explanation',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text' },
        { name: 'ne', title: 'Nepali', type: 'text' },
      ],
    }),
  ],
  orderings: [
    { title: 'Word (English)', name: 'wordEnAsc', by: [{ field: 'word.en', direction: 'asc' }] },
    { title: 'Word (Nepali)', name: 'wordNeAsc', by: [{ field: 'word.ne', direction: 'asc' }] },
  ],
  preview: { select: { title: 'word.en', subtitle: 'word.ne' } },
})
