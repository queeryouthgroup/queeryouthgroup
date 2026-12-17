import { defineField, defineType } from 'sanity'

export const litigationCaseType = defineType({
  name: 'litigationCase',
  title: 'Litigation Cases',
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
      options: { list: ['Filed', 'Ongoing', 'Decided', 'Appealed'] },
    }),
    defineField({
      name: 'court',
      type: 'string',
      options: { list: ['Supreme Court', 'High Court', 'District Court'] },
    }),
    defineField({ name: 'filedDate', type: 'date' }),
    defineField({
      name: 'summary',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text' },
        { name: 'ne', title: 'Nepali', type: 'text' },
      ],
    }),
    defineField({
      name: 'documents',
      title: 'Documents (PDF)',
      type: 'array',
      of: [{ type: 'file' }],
    }),
  ],
  preview: { select: { title: 'title.en', subtitle: 'status' } },
})