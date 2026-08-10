const testimonials = [
  {
    name: "Farhana R.",
    location: "Gulshan, Dhaka",
    quote:
      "Ordered the Sarina dining set after messaging on WhatsApp — they sent extra photos before I paid anything. Delivery was on time and the table looks even better in person.",
    rating: 5,
  },
  {
    name: "Imran K.",
    location: "Uttara, Dhaka",
    quote:
      "Had them build a custom wardrobe for an awkward corner in my flat. Took a bit longer than a standard piece but it fits perfectly — worth the wait.",
    rating: 5,
  },
  {
    name: "Nusrat J.",
    location: "Dhanmondi, Dhaka",
    quote:
      "Good solid wood, not the flimsy stuff. The lounge chair was fully assembled on arrival, which I wasn't expecting.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="border-t border-line bg-bg py-14">
      <div className="wrap">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold text-ink">What Customers Say</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Real feedback from people who've furnished their homes with us
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 min-[721px]:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border border-line bg-white p-6"
            >
              <div className="mb-3 text-sm text-sale">
                {"★".repeat(t.rating)}
                <span className="text-line">{"★".repeat(5 - t.rating)}</span>
              </div>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-ink-soft">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <div className="text-sm font-semibold text-ink">{t.name}</div>
                <div className="text-xs text-ink-soft">{t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}