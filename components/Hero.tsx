import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg">
      <div className="mx-auto grid max-w-site grid-cols-1 items-center gap-10 px-[18px] py-9 sm:px-7 min-[821px]:grid-cols-2 min-[821px]:py-14">
        <div>
          <span className="mb-4 inline-block rounded-md bg-primary px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-wide text-white">
            New Collection 2026
          </span>
          <h1 className="mb-4 text-[clamp(30px,4vw,46px)] leading-[1.12]">
            Solid wood furniture, made in Dhaka.
          </h1>
          <p className="mb-[26px] max-w-[400px] text-[15.5px] text-ink-soft">
            Sofas, beds, and dining sets built to last — fair prices, free
            delivery across Dhaka, 3-year warranty on every frame.
          </p>
          <a href="#products" className="btn-primary">
            Shop Now
          </a>
        </div>
        <div className="aspect-[5/4] overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=900&q=80"
            alt="Modern living room furniture"
            width={900}
            height={720}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
