import { UserIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const personType = defineType({
  name: 'person',
  title: 'People',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'ne', title: 'Nepali', type: 'string' },
      ],
    }),
    defineField({ name: 'pronoun', title: 'Pronoun', type: 'string' }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'email',
      title: 'Email',
      description: 'Optional.',
      type: 'string',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'alumni',
      title: 'Alumni',
      description: 'Turn on for past members.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'name.en', subtitle: 'name.ne', media: 'photo' },
  },
})
