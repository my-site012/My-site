import Link from "next/link";

interface PopularSearchesProps {
  locationName: string;
  slug: string;
  category: "call-girls" | "call-boys" | "massage";
  isState?: boolean;
}

/**
 * Renders 10 popular search keyword pills for each city or state page.
 */
export default function PopularSearches({
  locationName,
  slug,
  category,
  isState = false,
}: PopularSearchesProps) {
  const loc = locationName.toLowerCase();
  const href = isState ? `/${category}/state/${slug}` : `/${category}/${slug}`;

  const keywordsByCategory: Record<PopularSearchesProps["category"], string[]> = {
    "call-girls": [
      `call girls in ${loc}`,
      `${loc} escorts`,
      `${loc} call girl`,
      `${loc} call girls number`,
      `${loc} call girl whatsapp number`,
      `cheap call girls in ${loc}`,
      `independent call girls in ${loc}`,
      `high profile call girls in ${loc}`,
      `local call girls in ${loc}`,
      `escort service in ${loc}`,
    ],
    "call-boys": [
      `call boys in ${loc}`,
      `${loc} male escorts`,
      `${loc} call boy`,
      `${loc} call boy number`,
      `gigolo service in ${loc}`,
      `call boy in ${loc}`,
      `independent call boys ${loc}`,
      `male escort job in ${loc}`,
      `call boy whatsapp number ${loc}`,
      `local call boys in ${loc}`,
    ],
    massage: [
      `massage in ${loc}`,
      `${loc} body massage`,
      `female to male massage ${loc}`,
      `b2b massage in ${loc}`,
      `${loc} spa service`,
      `full body massage ${loc}`,
      `happy ending massage ${loc}`,
      `home massage service in ${loc}`,
      `cheap body massage in ${loc}`,
      `massage girl number ${loc}`,
    ],
  };

  const keywords = keywordsByCategory[category];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 my-8 shadow-sm not-prose">
      <h3 className="text-lg font-bold text-rose-500 mb-4">
        Popular {locationName} Searches
      </h3>
      <div className="flex flex-wrap gap-2.5">
        {keywords.map((kw, i) => (
          <Link
            key={i}
            prefetch={false}
            href={href}
            className="px-4 py-1.5 rounded-full text-xs md:text-sm font-medium bg-slate-800 text-slate-200 border border-slate-700 hover:bg-rose-600 hover:text-white hover:border-rose-600 transition-colors"
          >
            {kw}
          </Link>
        ))}
      </div>
    </div>
  );
}
