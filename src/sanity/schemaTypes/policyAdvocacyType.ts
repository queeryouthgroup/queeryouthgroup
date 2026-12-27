import { DocumentTextIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export const policyAdvocacyType = defineType({
  name: 'policyAdvocacy',
  title: 'Policy Advocacy',
  type: 'document',
  icon: DocumentTextIcon,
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
          { title: 'Writ', value: 'writ' },
          { title: 'Draft', value: 'draft' },
          { title: 'Directive', value: 'directive' },
          { title: 'Petition drive', value: 'petitionDrive' },
          { title: 'Committee submission', value: 'committeeSubmission' },
          { title: 'Demand sheet', value: 'demandSheet' },
          { title: 'Joint statement', value: 'jointStatement' },
        ],
      },
    }),
    defineField({ name: 'date', type: 'date' }),
    defineField({
      name: 'addressedTo',
      title: 'Addressed to',
      description: 'The body it went to, such as a ministry or a parliament committee.',
      type: 'string',
    }),
    defineField({
      name: 'qygRole',
      title: 'QYG role',
      type: 'string',
      options: {
        list: [
          { title: 'Led', value: 'led' },
          { title: 'Signed', value: 'signed' },
          { title: 'Supported', value: 'supported' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'partners',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [
          { title: 'Submitted', value: 'submitted' },
          { title: 'Under consideration', value: 'underConsideration' },
          { title: 'Adopted', value: 'adopted' },
          { title: 'Rejected', value: 'rejected' },
          { title: 'Superseded', value: 'superseded' },
        ],
      },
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
  ],
  preview: { select: { title: 'title', subtitle: 'language' } },
})
