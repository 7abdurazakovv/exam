import React from "react";

function Section5() {
  return (
    <section className="relative flex min-h-[520px] items-end justify-center overflow-hidden pb-20">
      <img
        src="https://images.unsplash.com/photo-1502680390469-be75c86b6360?w=1600&h=700&fit=crop"
        alt="Ocean wave"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white" />

      <span
        className="pointer-events-none absolute bottom-32 left-1/2 w-full -translate-x-1/2 text-center text-6xl font-black tracking-wider text-transparent md:text-8xl lg:text-9xl"
        style={{ WebkitTextStroke: "2px rgba(255,255,255,0.5)" }}
      >
        EXPLORE THE WORLD
      </span>

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-white">
        <p className="script-font mb-4 text-lg text-white/90">
          Next Adventure Destination
        </p>
        <h2 className="mb-8 text-3xl leading-tight font-bold md:text-5xl">
          Popular Travel Destinations Available Worldwide
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold tracking-wider text-[#7B2CBF] uppercase transition hover:bg-white/90"
        >
          Book your trip now
          <span>→</span>
        </button>
      </div>
    </section>
  );
}

export default Section5;
