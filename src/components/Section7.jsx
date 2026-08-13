import React from "react";
import blog1 from "../assets/blog-1.png";
import blog2 from "../assets/blog-2.png";
import blog3 from "../assets/blog-3.png";

const articles = [
  {
    image: blog1,
    category: "Spiritual & Wellness",
    title: "Coastal Cruise: Seaside Tours For Beach Buffs",
    date: "15th Jan, 2025",
    readTime: "4 Min In Read",
    featured: true,
  },
  {
    image: blog2,
    category: "Spiritual & Wellness",
    title: "Coastal Cruise: Seaside Tours For Beach Buffs",
    date: "15th Jan, 2025",
    readTime: "4 Min In Read",
    featured: false,
  },
  {
    image: blog3,
    category: "Spiritual & Wellness",
    title: "Coastal Cruise: Seaside Tours For Beach Buffs",
    date: "15th Jan, 2025",
    readTime: "4 Min In Read",
    featured: false,
  },
];

function MetaRow({ date, readTime }) {
  return (
    <div className="flex items-center gap-4 text-xs text-gray-400">
      <span>📅 {date}</span>
      <span>🕐 {readTime}</span>
    </div>
  );
}

function Section7() {
  const [featured, ...rest] = articles;

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="script-font mb-3 text-lg text-[#7B2CBF]">
            Blog And Article
          </p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Latest News & Articles
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-500">
            Are You Tired Of The Typical Tourist Destinations And Looking To
            Step Out Of Your Comfort Zone travel
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-72 w-full object-cover"
            />
            <div className="p-6">
              <span className="mb-3 inline-block rounded-full bg-[#7B2CBF]/10 px-3 py-1 text-xs font-semibold text-[#7B2CBF]">
                {featured.category}
              </span>
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                {featured.title}
              </h3>
              <MetaRow date={featured.date} readTime={featured.readTime} />
            </div>
          </article>

          <div className="flex flex-col gap-6">
            {rest.map((article) => (
              <article
                key={article.title + article.image}
                className="flex overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-auto w-40 shrink-0 object-cover sm:w-48"
                />
                <div className="flex flex-col justify-center p-5">
                  <span className="mb-2 inline-block w-fit rounded-full bg-[#7B2CBF]/10 px-3 py-1 text-xs font-semibold text-[#7B2CBF]">
                    {article.category}
                  </span>
                  <h3 className="mb-3 text-sm font-bold text-gray-900 sm:text-base">
                    {article.title}
                  </h3>
                  <MetaRow date={article.date} readTime={article.readTime} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-gray-500">
          Want To See Our Recent News & Updates.{" "}
          <a href="#" className="font-semibold text-[#7B2CBF] hover:underline">
            Click Here To View More
          </a>
        </p>
      </div>
    </section>
  );
}

export default Section7;
