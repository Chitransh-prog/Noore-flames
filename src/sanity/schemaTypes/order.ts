import { defineField, defineType } from 'sanity'

export const order = defineType({
  name: 'order',
  title: 'Customer Orders',
  type: 'document',
  fields: [
    defineField({
      name: 'orderNumber',
      title: 'Order Reference Number',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'customerName',
      title: 'Customer Name',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Shipping Address',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'pincode',
      title: 'PIN Code',
      type: 'string',
    }),
    defineField({
      name: 'items',
      title: 'Ordered Line Items',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string' },
            { name: 'variantLabel', type: 'string' },
            { name: 'price', type: 'number' },
            { name: 'qty', type: 'number' },
          ],
        },
      ],
    }),
    defineField({
      name: 'subtotal',
      title: 'Subtotal Amount (INR)',
      type: 'number',
    }),
    defineField({
      name: 'shippingFee',
      title: 'Shipping Fee (INR)',
      type: 'number',
    }),
    defineField({
      name: 'totalAmount',
      title: 'Total Order Amount (INR)',
      type: 'number',
    }),
    defineField({
      name: 'paymentStatus',
      title: 'Razorpay Payment Status',
      type: 'string',
      options: {
        list: [
          { title: 'Paid', value: 'paid' },
          { title: 'Pending', value: 'pending' },
          { title: 'Failed', value: 'failed' },
        ],
      },
      initialValue: 'pending',
    }),
    defineField({
      name: 'razorpayOrderId',
      title: 'Razorpay Order ID',
      type: 'string',
    }),
    defineField({
      name: 'razorpayPaymentId',
      title: 'Razorpay Payment ID',
      type: 'string',
    }),
    defineField({
      name: 'shippingStatus',
      title: 'Shiprocket Order Status',
      type: 'string',
      options: {
        list: [
          { title: 'Unfulfilled', value: 'unfulfilled' },
          { title: 'Processing', value: 'processing' },
          { title: 'Shipped', value: 'shipped' },
          { title: 'Delivered', value: 'delivered' },
        ],
      },
      initialValue: 'unfulfilled',
    }),
    defineField({
      name: 'shiprocketShipmentId',
      title: 'Shiprocket Tracking / Shipment ID',
      type: 'string',
    }),
    defineField({
      name: 'createdAt',
      title: 'Order Date & Time',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      orderNumber: 'orderNumber',
      name: 'customerName',
      total: 'totalAmount',
      status: 'paymentStatus',
    },
    prepare: ({ orderNumber, name, total, status }) => ({
      title: `Order #${orderNumber ?? '—'} — ${name ?? 'Guest'}`,
      subtitle: `₹${total ?? 0} · Payment: ${status?.toUpperCase() ?? 'PENDING'}`,
    }),
  },
})
