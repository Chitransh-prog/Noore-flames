import { defineField, defineType } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug', type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'kind', title: 'Product Type', type: 'string',
      options: { list: ['perfume', 'attar', 'candle'], layout: 'radio' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'tagline', type: 'string', description: 'One line shown under the name' }),
    defineField({ name: 'description', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'price', type: 'number', description: 'INR, inclusive of tax', validation: (r) => r.required().min(1) }),
    defineField({ name: 'compareAtPrice', type: 'number' }),
    defineField({ name: 'sizeMl', title: 'Size (ml / g)', type: 'number' }),
    defineField({ name: 'stock', type: 'number', initialValue: 0 }),
    defineField({
      name: 'notes', title: 'Fragrance Notes', type: 'object',
      fields: [
        { name: 'top', type: 'array', of: [{ type: 'string' }] },
        { name: 'heart', type: 'array', of: [{ type: 'string' }] },
        { name: 'base', type: 'array', of: [{ type: 'string' }] },
      ],
    }),
    defineField({ name: 'candleQuote', type: 'string', description: 'Only for candles — the quote printed on the jar' }),
    defineField({
      name: 'images', type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'accentColor', type: 'string',
      description: 'Hex used for the 3D liquid + page accent, e.g. #C9A227',
      initialValue: '#C9A227',
    }),
    defineField({ name: 'model3d', title: '3D Model (.glb)', type: 'file', options: { accept: '.glb' } }),
    defineField({ name: 'forWomen', type: 'boolean', initialValue: false }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'kind', media: 'images.0' },
  },
})
