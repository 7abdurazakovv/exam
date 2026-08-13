import React from "react";

function Section8() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#7B2CBF]">
        <div className="grid items-center gap-8 p-8 md:grid-cols-[1fr_1.5fr] md:p-12">
          <div className="relative flex justify-center">
            <div className="relative h-56 w-40 rotate-[-8deg] overflow-hidden rounded-3xl border-4 border-white/20 bg-gray-900 shadow-2xl">
              <div className="flex h-full flex-col items-center justify-center p-4 text-center text-white">
                <span className="mb-2 text-2xl">✈️</span>
                <p className="text-xs font-bold">Travox App</p>
                <p className="mt-1 text-[10px] text-white/60">Explore Tours</p>
              </div>
            </div>
            <div className="absolute top-4 left-1/2 h-56 w-40 translate-x-4 rotate-[8deg] overflow-hidden rounded-3xl border-4 border-white/20 bg-gray-800 shadow-2xl">
              <div className="flex h-full flex-col items-center justify-center p-4 text-center text-white">
                <span className="mb-2 text-2xl">🗺️</span>
                <p className="text-xs font-bold">Travox App</p>
                <p className="mt-1 text-[10px] text-white/60">Book Now</p>
              </div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="script-font mb-3 text-lg text-white/80">
              Explore Tour
            </p>
            <h2 className="mb-8 text-2xl leading-tight font-bold text-white md:text-3xl">
              Download Our App From Google & App Store!
            </h2>
            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              <button
                type="button"
                className="flex items-center gap-3 rounded-xl bg-black px-5 py-3 text-white transition hover:bg-gray-900"
              >
                <span className="text-2xl">▶</span>
                <div className="text-left">
                  <p className="text-[10px] leading-none text-white/60">
                    GET IT ON
                  </p>
                  <p className="text-sm font-bold">Google Play</p>
                </div>
              </button>
              <button
                type="button"
                className="flex items-center gap-3 rounded-xl bg-black px-5 py-3 text-white transition hover:bg-gray-900"
              >
                <span className="text-2xl"></span>
                <div className="text-left">
                  <p className="text-[10px] leading-none text-white/60">
                    Download on the
                  </p>
                  <p className="text-sm font-bold">App Store</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section8;
