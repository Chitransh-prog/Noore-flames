import { defineField, defineType } from 'sanity'

export const heroSlide = defineType({
  name: 'heroSlide',
  title: 'Hero Slide',
  type: 'document',
  fields: [
    defineField({
      name: 'backgroundImage',
      title: 'Background Image (2400px wide, dark side preferred)',
      type: 'image',
      options: { hotspot: true },
      description: 'The hotspot decides which area stays visible when cropped',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'overlayOpacity',
      title: 'Dark Overlay (0 = none, 60 = heavy)',
      type: 'number',
      initialValue: 35,
      validation: (r) => r.min(0).max(80),
      description: 'How much to darken the image so text stays legible',
    }),
    defineField({
      name: 'textPosition',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Centre', value: 'center' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'left',
    }),
    defineField({
      name: 'eyebrow',
      type: 'string',
      description: 'Small caps line above headline',
    }),
    defineField({
      name: 'headline',
      type: 'string',
      description: 'Wrap ONE word in *asterisks* to italicise — e.g. "Where fragrance meets *Flames*"',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'tagline', type: 'text', rows: 2 }),
    defineField({ name: 'ctaText', type: 'string', initialValue: 'Shop Now' }),
    defineField({
      name: 'ctaLink',
      type: 'string',
      description: 'e.g. /product/noor-oud-royale',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'secondaryLinkText', type: 'string' }),
    defineField({ name: 'secondaryLink', type: 'string' }),
    defineField({ name: 'order', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'headline', subtitle: 'ctaText', media: 'backgroundImage' },
  },
})