import { defineField, defineType } from 'sanity'

export const order = defineType({
  name: 'order',
  title: 'Order',
  type: 'document',
  fields: [
    defineField({ name: 'orderNumber', type: 'string', readOnly: true }),
    defineField({ name: 'razorpayOrderId', type: 'string', readOnly: true }),
    defineField({ name: 'razorpayPaymentId', type: 'string', readOnly: true }),
    defineField({
      name: 'status', type: 'string',
      options: { list: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'] },
      initialValue: 'pending',
    }),
    defineField({ name: 'amount', type: 'number', description: 'INR' }),
    defineField({
      name: 'customer', type: 'object',
      fields: [
        { name: 'name', type: 'string' },
        { name: 'email', type: 'string' },
        { name: 'phone', type: 'string' },
        { name: 'address', type: 'text', rows: 3 },
        { name: 'pincode', type: 'string' },
      ],
    }),
    defineField({
      name: 'items', type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string' },
          { name: 'productId', type: 'string' },
          { name: 'qty', type: 'number' },
          { name: 'price', type: 'number' },
        ],
      }],
    }),
    defineField({ name: 'placedAt', type: 'datetime' }),
  ],
  preview: { select: { title: 'orderNumber', subtitle: 'status' } },
})
