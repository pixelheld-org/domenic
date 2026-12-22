"use client";

import { useContext, useEffect, useId, useRef, useState } from "react";
import { ExpandedReviewContext } from "./GoogleReviewsMarquee";

export function ReviewText({
  reviewId,
  name,
  text,
}: {
  reviewId: string;
  name: string;
  text: string;
}) {
  const { expandedId, setExpandedId, revealCard } = useContext(ExpandedReviewContext);
  const expanded = expandedId === reviewId;
  const [overflows, setOverflows] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);
  const textId = useId();

  // Button nur zeigen, wenn eingeklappt wirklich Text abgeschnitten wird
  useEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;
    const observer = new ResizeObserver(() => {
      setOverflows(el.scrollHeight > el.clientHeight + 1);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded, text]);

  const toggle = () => {
    if (!expanded) {
      setExpandedId(reviewId);
      if (textRef.current) revealCard(textRef.current);
      return;
    }
    setExpandedId(null);
    // Nach einer langen Bewertung zurück zum Kartenanfang statt weit darunter zu landen
    const top = textRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 100) window.scrollBy({ top: top - 160, behavior: "instant" });
  };

  // Mindesthöhe = 6 Zeilen + Button, damit eingeklappte Karten gleich hoch sind
  return (
    <div className="mt-4 flex-1 min-h-[10.5rem]">
      <p
        ref={textRef}
        id={textId}
        className={`text-sm text-[#444] leading-relaxed break-words ${
          expanded ? "" : "line-clamp-6"
        }`}
      >
        {text}
      </p>
      {/* Ohne data-edit-id: der Button wiederholt sich pro Karte, IDs müssen eindeutig sein */}
      {(overflows || expanded) && (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls={textId}
          aria-label={`${expanded ? "Weniger anzeigen" : "Mehr lesen"}: Bewertung von ${name}`}
          className="relative mt-2 block cursor-pointer text-sm font-bold text-[#0d4f4f] underline-offset-4 hover:underline after:absolute after:-inset-x-3 after:-inset-y-2.5"
        >
          {expanded ? "Weniger anzeigen" : "Mehr lesen"}
        </button>
      )}
    </div>
  );
}
