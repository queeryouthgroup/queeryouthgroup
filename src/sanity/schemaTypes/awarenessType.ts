import { BulbOutlineIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const awarenessType = defineType({
  name: 'awareness',
  title: 'Awareness',
  type: 'document',
  icon: BulbOutlineIcon,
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
      name: 'format',
      type: 'string',
      options: {
        list: [
          { title: 'Workshop', value: 'workshop' },
          { title: 'Training', value: 'training' },
          { title: 'Campaign', value: 'campaign' },
          { title: 'Publication', value: 'publication' },
          { title: 'Public event', value: 'publicEvent' },
        ],
      },
    }),
    defineField({ name: 'startDate', title: 'Start date', type: 'date' }),
    defineField({ name: 'endDate', title: 'End date', type: 'date' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({
      name: 'audience',
      description: 'Who it was for.',
      type: 'string',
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
      name: 'materials',
      description: 'Anything produced that you can link to.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'material',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'url', title: 'URL', type: 'url' },
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        },
      ],
    }),
    defineField({
      name: 'participantCount',
      title: 'Participant count',
      description: 'Optional. A number only, no names.',
      type: 'number',
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'language' } },
})
