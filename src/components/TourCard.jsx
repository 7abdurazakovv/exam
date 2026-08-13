import React from "react";

function HeartIcon() {
  return (
    <svg className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 20.5l-1.45-1.32C5.4 14.36 2 11.28 2 7.5 2 5 4 3 6.5 3c1.74 0 3.41 1.01 4.22 2.44h.56C12.09 4.01 13.76 3 15.5 3 18 3 20 5 20 7.5c0 3.78-3.4 6.86-8.55 11.68L12 20.5z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21s7-4.5 7-10a7 7 0 10-14 0c0 5.5 7 10 7 10z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function StarIcon({ filled }) {
  return (
    <svg
      className={`h-3.5 w-3.5 ${filled ? "text-yellow-400" : "text-gray-300"}`}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
    >
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function TourCard({
  image,
  title,
  location,
  duration,
  price,
  originalPrice = null,
  badge = "Featured",
  badgeType = "featured",
  reviews = 0,
  hasRating = false,
}) {
  const badgeColors =
    badgeType === "sale"
      ? "bg-red-500"
      : "bg-orange-500";

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <img src={image} alt={title} className="h-52 w-full object-cover" />
        <span
          className={`absolute top-4 left-0 rounded-r-md ${badgeColors} px-3 py-1 text-xs font-semibold text-white`}
        >
          {badge}
        </span>
        <button
          type="button"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow"
          aria-label="Add to wishlist"
        >
          <HeartIcon />
        </button>
      </div>

      <div className="p-5">
        <h3 className="mb-3 line-clamp-2 text-base font-bold text-gray-900">
          {title}
        </h3>

        <div className="mb-2 flex items-center gap-1.5 text-sm text-gray-500">
          <LocationIcon />
          <span>{location}</span>
        </div>

        <div className="mb-4 flex items-center gap-1.5 text-sm text-gray-500">
          <ClockIcon />
          <span>{duration}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#7B2CBF] px-3 py-1.5 text-sm font-bold text-white">
              ${price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <StarIcon filled={hasRating} />
            <span>({reviews} Review{reviews !== 1 ? "s" : ""})</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default TourCard;
