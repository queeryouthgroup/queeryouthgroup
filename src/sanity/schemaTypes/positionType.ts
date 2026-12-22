import { UsersIcon } from '@sanity/icons'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const positionType = defineType({
  name: 'position',
  title: 'Positions',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'ne', title: 'Nepali', type: 'string' },
      ],
    }),
    defineField({
      name: 'group',
      title: 'Group',
      type: 'string',
      options: {
        list: [
          { title: 'Board', value: 'board' },
          { title: 'Staff', value: 'staff' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'department', title: 'Department', type: 'string' }),
    defineField({
      name: 'reportsTo',
      title: 'Reports to',
      type: 'reference',
      to: [{ type: 'position' }],
    }),
    defineField({
      name: 'heldBy',
      title: 'Held by',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'person' }] })],
    }),
    defineField({
      name: 'order',
      title: 'Order',
      description: 'Lower numbers are shown first.',
      type: 'number',
    }),
  ],
  orderings: [
    { title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title.en', group: 'group', department: 'department' },
    prepare: ({ title, group, department }) => ({
      title,
      subtitle: [group, department].filter(Boolean).join(' · '),
    }),
  },
})
