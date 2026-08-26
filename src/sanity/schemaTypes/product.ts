import { defineField, defineType } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product Catalog',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Product Overview', default: true },
    { name: 'pricing', title: 'Variants & Pricing' },
    { name: 'notes', title: 'Olfactory Notes & Details' },
    { name: 'threeD', title: '3D Interactive Experience' },
    { name: 'media', title: 'Imagery' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Product Title',
      type: 'string',
      group: 'basics',
      validation: (Rule) => Rule.required().error('Product title is required'),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'basics',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Category Type',
      type: 'string',
      group: 'basics',
      options: {
        list: [
          { title: 'Fine Eau de Parfum', value: 'perfume' },
          { title: 'Traditional Attar Oil', value: 'attar' },
          { title: 'Handcrafted Candle', value: 'candle' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Subtitle / Tagline',
      type: 'string',
      group: 'basics',
      description: 'E.g., Smoked Oud & Kashmiri Saffron',
    }),
    defineField({
      name: 'sku',
      title: 'Base SKU',
      type: 'string',
      group: 'basics',
    }),
    defineField({
      name: 'badge',
      title: 'Product Badge',
      type: 'string',
      group: 'basics',
      options: {
        list: [
          { title: 'Bestseller', value: 'Bestseller' },
          { title: 'New Launch', value: 'New' },
          { title: 'Limited Batch', value: 'Limited Edition' },
          { title: 'Exclusive', value: 'Exclusive' },
        ],
      },
    }),
    defineField({
      name: 'description',
      title: 'Product Narrative',
      type: 'array',
      of: [{ type: 'block' }],
      group: 'basics',
    }),
    defineField({
      name: 'forWomen',
      title: 'For Her Collection',
      type: 'boolean',
      group: 'basics',
      initialValue: false,
    }),
    defineField({
      name: 'featured',
      title: 'Feature on Storefront Homepage',
      type: 'boolean',
      group: 'basics',
      initialValue: true,
    }),

    // --- Variants & Pricing ---
    defineField({
      name: 'variants',
      title: 'Sizes & Price Variants',
      type: 'array',
      group: 'pricing',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Size Label (e.g. 50ml, 12ml, 200g)', type: 'string' },
            { name: 'price', title: 'Price (INR)', type: 'number' },
            { name: 'compareAtPrice', title: 'Original Price (INR)', type: 'number' },
            { name: 'stock', title: 'Inventory Stock Level', type: 'number', initialValue: 20 },
            { name: 'sku', title: 'Variant SKU', type: 'string' },
          ],
          preview: {
            select: { title: 'label', subtitle: 'price' },
            prepare: ({ title, subtitle }) => ({ title, subtitle: `₹${subtitle ?? 0}` }),
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),

    // --- Olfactory Notes & Details ---
    defineField({
      name: 'notes',
      title: 'Fragrance Pyramid Notes',
      type: 'object',
      group: 'notes',
      fields: [
        { name: 'top', title: 'Top Notes', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
        { name: 'heart', title: 'Heart Notes', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
        { name: 'base', title: 'Base Notes', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
      ],
    }),
    defineField({
      name: 'ingredients',
      title: 'Botanical Ingredients',
      type: 'text',
      rows: 3,
      group: 'notes',
    }),
    defineField({
      name: 'howToUse',
      title: 'Ritual / How to Apply',
      type: 'text',
      rows: 3,
      group: 'notes',
    }),
    defineField({
      name: 'longevity',
      title: 'Sillage & Longevity',
      type: 'string',
      group: 'notes',
      description: 'E.g., 8–12 hours on skin',
    }),
    defineField({
      name: 'burnTime',
      title: 'Candle Burn Time',
      type: 'string',
      group: 'notes',
      description: 'E.g., Approx. 45–50 hours burn time',
    }),
    defineField({
      name: 'candleQuote',
      title: 'Vessel Inscription / Quote',
      type: 'string',
      group: 'notes',
      description: 'Inscribed on the glass jar or ceramic vessel',
    }),

    // --- 3D Interactive Configuration ---
    defineField({
      name: 'has3DModel',
      title: 'Enable 3D Interactive Viewer',
      type: 'boolean',
      group: 'threeD',
      initialValue: true,
    }),
    defineField({
      name: 'model3d',
      title: '3D Model Asset (.glb)',
      type: 'file',
      options: { accept: '.glb' },
      group: 'threeD',
      description: 'Custom 3D model file (.glb format) for WebGL scene',
    }),
    defineField({
      name: 'candleShape',
      title: '3D Vessel Geometry Shape',
      type: 'string',
      group: 'threeD',
      options: {
        list: [
          { title: 'Matte Jar Vessel', value: 'jar' },
          { title: 'Bear Sculpture', value: 'bear' },
          { title: 'Orb / Sphere', value: 'sphere' },
          { title: 'Ribbed Pillar', value: 'pillar' },
        ],
      },
      initialValue: 'jar',
    }),
    defineField({
      name: 'accentColor',
      title: 'Liquid & Ambient Accent Hex Color',
      type: 'string',
      group: 'threeD',
      initialValue: '#C8AE7A',
      description: 'Hex color driving liquid shader and atmospheric glow',
    }),

    // --- Imagery ---
    defineField({
      name: 'images',
      title: 'Product Photography Gallery',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: 'title', kind: 'kind', media: 'images.0', price: 'variants.0.price' },
    prepare: ({ title, kind, media, price }) => ({
      title,
      subtitle: `${kind?.toUpperCase() ?? 'PRODUCT'} · ₹${price ?? '—'}`,
      media,
    }),
  },
})
