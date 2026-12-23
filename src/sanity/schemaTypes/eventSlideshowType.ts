import { defineArrayMember, defineField, defineType } from 'sanity'

export const eventSlideshowType = defineType({
  name: 'eventSlideshow',
  title: 'Event Slideshow',
  type: 'document',
  fields: [
    defineField({
      name: 'slideshowImages',
      title: 'Slideshow images',
      description: 'The event images shown in the events slideshow on the homepage.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: 'Event Slideshow' }) },
})
