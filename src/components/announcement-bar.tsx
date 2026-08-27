export default function AnnouncementBar() {
  return (
    <div className="relative z-[60] bg-charcoal px-3 py-1.5 sm:px-4 sm:py-2.5 text-center text-ivory">
      <p className="eyebrow !text-ivory/85 text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] truncate sm:whitespace-normal">
        Free shipping above ₹999
        <span className="mx-1.5 text-gold sm:mx-2">·</span>
        Hand-poured in New Delhi
        <span className="mx-2 hidden text-gold sm:inline">·</span>
        <span className="hidden sm:inline">COD available</span>
      </p>
    </div>
  )
}

