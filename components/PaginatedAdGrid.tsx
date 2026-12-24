"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import AdCard from "./AdCard";

export interface GridAdCard {
  id: string;
  title: string;
  location: string;
  price: number;
  imagePath: string;
  phone?: string;
  isBoy?: boolean;
  isMassage?: boolean;
}

interface PaginatedAdGridProps {
  cards: GridAdCard[];
  heading: string;
  totalAdsLabel: string;
  emptyMessage: string;
  basePath: string;
  adsPerPage?: number;
}

function PaginatedAdGridInner({
  cards,
  heading,
  totalAdsLabel,
  emptyMessage,
  basePath,
  adsPerPage = 12,
}: PaginatedAdGridProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const totalPages = Math.max(1, Math.ceil(cards.length / adsPerPage));

  const paramPage = parseInt(searchParams.get("page") || "1", 10);
  const initialPage = isNaN(paramPage) || paramPage < 1 ? 1 : Math.min(paramPage, totalPages);
  const [currentPage, setCurrentPage] = useState(initialPage);

  useEffect(() => {
    const p = parseInt(searchParams.get("page") || "1", 10);
    const valid = isNaN(p) || p < 1 ? 1 : Math.min(p, totalPages);
    setCurrentPage(valid);
  }, [searchParams, totalPages]);

  const paginatedCards = cards.slice((currentPage - 1) * adsPerPage, currentPage * adsPerPage);

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage);
    router.push(`${basePath}?page=${nextPage}`, { scroll: true });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl text-gray-900">{heading}</h2>
        <span className="text-gray-500 text-sm">
          {totalAdsLabel} (Page {currentPage}/{totalPages})
        </span>
      </div>

      {paginatedCards.length > 0 ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {paginatedCards.map((card, index) => (
              <AdCard
                key={card.id}
                id={card.id}
                title={card.title}
                location={card.location}
                price={card.price}
                imagePath={card.imagePath}
                index={index}
                phone={card.phone}
                isBoy={card.isBoy}
                isMassage={card.isMassage}
              />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            {currentPage < totalPages ? (
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition shadow-lg flex items-center gap-2 cursor-pointer"
              >
                Show More Profiles (Page {currentPage + 1}) →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handlePageChange(1)}
                className="bg-gray-900 text-white px-8 py-3 rounded-full font-bold hover:bg-black transition shadow-lg cursor-pointer"
              >
                ← Back to First Page
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="bg-white p-8 text-center rounded-lg shadow-sm border border-gray-100">
          <p className="text-gray-500">{emptyMessage}</p>
        </div>
      )}
    </section>
  );
}

/**
 * Client-side paginated ad grid so city pages remain 100% ISR/static cached on Vercel CDN.
 */
export default function PaginatedAdGrid(props: PaginatedAdGridProps) {
  const adsPerPage = props.adsPerPage ?? 12;
  const totalPages = Math.max(1, Math.ceil(props.cards.length / adsPerPage));
  const pageOneCards = props.cards.slice(0, adsPerPage);

  return (
    <Suspense
      fallback={
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl text-gray-900">{props.heading}</h2>
            <span className="text-gray-500 text-sm">
              {props.totalAdsLabel} (Page 1/{totalPages})
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {pageOneCards.map((card, index) => (
              <AdCard
                key={card.id}
                id={card.id}
                title={card.title}
                location={card.location}
                price={card.price}
                imagePath={card.imagePath}
                index={index}
                phone={card.phone}
                isBoy={card.isBoy}
                isMassage={card.isMassage}
              />
            ))}
          </div>
        </section>
      }
    >
      <PaginatedAdGridInner {...props} />
    </Suspense>
  );
}
