export default function AnnouncementBar() {
  return (
    <div className="relative z-[60] bg-charcoal px-4 py-2.5 text-center text-ivory">
      <p className="eyebrow !text-ivory/85">
        Free shipping above ₹999
        <span className="mx-2 text-gold">·</span>
        Hand-poured in New Delhi
        <span className="mx-2 hidden text-gold sm:inline">·</span>
        <span className="hidden sm:inline">COD available</span>
      </p>
    </div>
  )
}
