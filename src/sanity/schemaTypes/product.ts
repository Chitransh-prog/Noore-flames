import { defineField, defineType } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Basics', default: true },
    { name: 'commerce', title: 'Pricing & Stock' },
    { name: 'detail', title: 'Detail & Care' },
    { name: 'media', title: 'Media' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'basics', validation: (r) => r.required() }),
    defineField({
      name: 'slug', type: 'slug', group: 'basics',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'kind', title: 'Product Type', type: 'string', group: 'basics',
      options: { list: ['perfume', 'attar', 'candle'], layout: 'radio' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'tagline', type: 'string', group: 'basics' }),
    defineField({ name: 'sku', type: 'string', group: 'basics' }),
    defineField({
      name: 'badge', type: 'string', group: 'basics',
      options: { list: ['Bestseller', 'New', 'Limited Edition', 'Last Few'] },
    }),
    defineField({ name: 'description', type: 'array', of: [{ type: 'block' }], group: 'basics' }),
    defineField({ name: 'forWomen', type: 'boolean', group: 'basics', initialValue: false }),
    defineField({ name: 'featured', type: 'boolean', group: 'basics', initialValue: false }),

    // --- pricing ---
    defineField({
      name: 'variants',
      title: 'Sizes',
      type: 'array',
      group: 'commerce',
      description: 'At least one. The first is selected by default on the product page.',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Size Label', type: 'string', description: 'e.g. 50ml, 12ml, 200g' },
          { name: 'price', type: 'number', description: 'INR, inclusive of tax' },
          { name: 'compareAtPrice', type: 'number' },
          { name: 'stock', type: 'number', initialValue: 0 },
          { name: 'sku', type: 'string' },
        ],
        preview: {
          select: { title: 'label', subtitle: 'price' },
          prepare: ({ title, subtitle }) => ({ title, subtitle: `₹${subtitle ?? 0}` }),
        },
      }],
      validation: (r) => r.required().min(1),
    }),

    // --- detail ---
    defineField({
      name: 'notes', title: 'Fragrance Notes', type: 'object', group: 'detail',
      fields: [
        { name: 'top', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
        { name: 'heart', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
        { name: 'base', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
      ],
    }),
    defineField({ name: 'ingredients', type: 'text', rows: 3, group: 'detail' }),
    defineField({ name: 'howToUse', title: 'How to Use', type: 'text', rows: 3, group: 'detail' }),
    defineField({
      name: 'longevity', type: 'string', group: 'detail',
      description: 'e.g. 6–8 hours on skin',
    }),
    defineField({
      name: 'burnTime', type: 'string', group: 'detail',
      description: 'Candles only — e.g. approx. 45 hours',
      hidden: ({ parent }) => parent?.kind !== 'candle',
    }),
    defineField({
      name: 'candleShape', title: 'Candle Shape', type: 'string', group: 'media',
      description: 'Drives which 3D model renders on the product page',
      options: {
        list: [
          { title: 'Jar / Vessel', value: 'jar' },
          { title: 'Bear', value: 'bear' },
          { title: 'Sphere', value: 'sphere' },
          { title: 'Ribbed Pillar', value: 'pillar' },
        ],
      },
      initialValue: 'jar',
      hidden: ({ parent }) => parent?.kind !== 'candle',
    }),
    defineField({
      name: 'candleQuote', type: 'string', group: 'detail',
      description: 'The line printed on the jar',
      hidden: ({ parent }) => parent?.kind !== 'candle',
    }),

    // --- media ---
    defineField({
      name: 'images', type: 'array', group: 'media',
      of: [{
        type: 'image',
        options: { hotspot: true },
        fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
      }],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'accentColor', type: 'string', group: 'media',
      description: 'Hex driving the 3D liquid and page accent',
      initialValue: '#C9A227',
    }),
    defineField({
      name: 'model3d', title: '3D Model (.glb)', type: 'file',
      options: { accept: '.glb' }, group: 'media',
    }),
  ],
  preview: {
    select: { title: 'title', kind: 'kind', media: 'images.0', price: 'variants.0.price' },
    prepare: ({ title, kind, media, price }) => ({
      title,
      subtitle: `${kind} · ₹${price ?? '—'}`,
      media,
    }),
  },
})
