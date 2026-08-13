import React from "react";
import avatar1 from "../assets/avatar-1.png";
import avatar2 from "../assets/avatar-2.png";
import avatar3 from "../assets/avatar-3.png";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Travel Enthusiast",
    text: "Travox made our honeymoon absolutely perfect. Every detail was handled with care and professionalism.",
    avatar: avatar1,
  },
  {
    name: "Michael Chen",
    role: "Adventure Seeker",
    text: "The tour packages are incredible value. We discovered places we never would have found on our own.",
    avatar: avatar2,
  },
  {
    name: "Emma Williams",
    role: "Family Traveler",
    text: "Booking was seamless and the customer support team was always available. Highly recommend Travox!",
    avatar: avatar3,
  },
];

function Section6() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-16 text-center">
          <p className="script-font mb-3 text-lg text-[#7B2CBF]">
            Clients Feedback About Us
          </p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            See Those Lovely Words From Clients
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-500">
            Are You Tired Of The Typical Tourist Destinations And Looking To
            Step Out Of Your Comfort Zonatravel
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-gray-100 bg-[#f8f8fb] p-8 shadow-sm transition hover:shadow-md"
            >
              <p className="mb-6 text-sm leading-relaxed text-gray-600 italic">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section6;
