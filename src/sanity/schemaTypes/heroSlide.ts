import { defineField, defineType } from 'sanity'

export const heroSlide = defineType({
  name: 'heroSlide',
  title: 'Hero Slide',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', description: 'Internal label only' }),
    defineField({ name: 'order', type: 'number', initialValue: 0 }),
    defineField({
      name: 'image', type: 'image',
      options: { hotspot: true },
      description: 'Cinematic still — 2400px wide minimum, dark or dimmable',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'video', title: 'Video (optional, muted loop)', type: 'file',
      options: { accept: 'video/mp4' },
      description: 'Keep under 6MB. The image is used as poster and as the mobile fallback.',
    }),
    defineField({ name: 'focal', title: 'Ken Burns Direction', type: 'string',
      options: { list: ['in', 'out', 'left', 'right'], layout: 'radio' }, initialValue: 'in' }),
  ],
  preview: { select: { title: 'title', media: 'image' } },
})
