import { defineField, defineType } from 'sanity'

export const eventType = defineType({
  name: 'event',
  title: 'Events',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string' },
        { name: 'ne', title: 'Nepali', type: 'string' },
      ],
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title.en' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [
          { title: 'Starting', value: 'starting' },
          { title: 'Processing', value: 'processing' },
          { title: 'Finished', value: 'finished' },
        ],
        layout: 'radio',
      },
      initialValue: 'starting',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'eventDate', title: 'Event Date', type: 'datetime' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({
      name: 'summary',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text' },
        { name: 'ne', title: 'Nepali', type: 'text' },
      ],
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'link',
      title: 'Registration link',
      description: 'Required while the event is Starting. Optional once it is Processing or Finished.',
      type: 'url',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const status = (context.document as { status?: string } | undefined)?.status
          if (status === 'starting' && !value) {
            return 'A registration link is required for events that are starting'
          }
          return true
        }),
    }),
  ],
  preview: { select: { title: 'title.en', subtitle: 'eventDate', media: 'image' } },
})
