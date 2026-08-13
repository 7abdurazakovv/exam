import React from "react";

const features = [
  {
    icon: "🌐",
    title: "Best Travel Agency",
    description:
      "Are you tired of the typical tourist destinations and looking to step out of your comfort zone?",
  },
  {
    icon: "🧳",
    title: "Secure Journey With Us",
    description:
      "Are you tired of the typical tourist destinations and looking to step out of your comfort zone?",
  },
];

function Section3() {
  return (
    <section className="overflow-hidden bg-white py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="pointer-events-none absolute top-0 left-0 h-full w-1/3 opacity-[0.04]">
          <svg viewBox="0 0 400 400" className="h-full w-full">
            <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" fill="none" />
            <ellipse cx="200" cy="200" rx="180" ry="90" stroke="currentColor" strokeWidth="1" fill="none" />
            <ellipse cx="200" cy="200" rx="90" ry="180" stroke="currentColor" strokeWidth="1" fill="none" />
          </svg>
        </div>

        <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="script-font mb-3 text-lg text-[#7B2CBF]">
              Dream Your Next Trip
            </p>
            <h2 className="mb-5 text-3xl leading-tight font-bold text-gray-900 md:text-4xl">
              discover when even you want to go
            </h2>
            <p className="mb-8 max-w-lg text-sm leading-relaxed text-gray-500">
              Are You Tired Of The Typical Tourist Destinations And Looking To
              Step Out Of Your Comfort Zone? Adventure Travel May Be The Perfect
              Solution For You! Here Are Four.
            </p>

            <div className="mb-10 space-y-6">
              {features.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-blue-200 bg-blue-50 text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-gray-900">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-3 rounded-full bg-[#7B2CBF] px-8 py-4 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-[#6928a8]"
            >
              Book your trip
              <span>→</span>
            </button>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=650&fit=crop"
                alt="Beach aerial view"
                className="h-[480px] w-72 rounded-3xl object-cover shadow-xl md:w-80"
              />
              <img
                src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=300&h=300&fit=crop"
                alt="Couple by the water"
                className="absolute -bottom-6 -left-16 h-44 w-44 rounded-2xl border-4 border-white object-cover shadow-lg md:-left-20 md:h-52 md:w-52"
              />
              <span className="absolute -top-4 left-8 text-4xl opacity-30">🧭</span>
              <span
                className="absolute top-1/2 -right-6 origin-center rotate-90 text-5xl font-black tracking-[0.3em] text-transparent md:-right-10 md:text-6xl"
                style={{ WebkitTextStroke: "1px #d1d5db" }}
              >
                TRAVEL
              </span>
            </div>
          </div>
        </div>

        <div className="mt-24 overflow-hidden rounded-3xl shadow-xl">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[280px]">
              <img
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=700&h=400&fit=crop"
                alt="Tropical beach"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-105"
                aria-label="Play video"
              >
                <span className="ml-1 text-xl text-[#7B2CBF]">▶</span>
              </button>
            </div>
            <div className="relative flex flex-col items-center justify-center bg-[#1a1f3a] px-8 py-16 text-center">
              <div className="pointer-events-none absolute right-0 bottom-0 opacity-10">
                <span className="text-8xl">🌴</span>
              </div>
              <p className="mb-2 text-sm text-white/70">Enjoy Summer Deals</p>
              <h3 className="mb-8 text-3xl font-bold text-white md:text-4xl">
                Up to 40% Discount!
              </h3>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-[#7B2CBF] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#6928a8]"
              >
                See details →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section3;
