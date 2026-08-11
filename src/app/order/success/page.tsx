export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>
}) {
  const { id } = await searchParams
  return (
    <section className="mx-auto max-w-lg px-6 py-60 text-center">
      <p className="eyebrow text-gold">Thank you</p>
      <h1 className="mt-4 text-4xl">Your order is confirmed</h1>
      <div className="rule-gold mx-auto my-8 w-32" />
      <p className="text-smoke">
        Order reference <strong>{id}</strong>. A confirmation has been sent to your email.
        Your fragrances will be dispatched within 2–3 business days.
      </p>
    </section>
  )
}
