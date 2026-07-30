"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import { BEWERBUNGS_LINK, WEBSITE_LINK } from "@/lib/constants";
import { getTrackingProps, withTrackingParams } from "@/lib/utm";

type Phase = "listing" | "striking" | "done";

const STRIKE_DELAY_MS = 1600;
const STRIKE_DURATION_MS = 500;

export function Reveal() {
  const [phase, setPhase] = useState<Phase>("listing");
  const [reduceMotion, setReduceMotion] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (media.matches) {
      setReduceMotion(true);
      setPhase("done");
      return;
    }

    const strikeTimer = setTimeout(() => setPhase("striking"), STRIKE_DELAY_MS);
    const doneTimer = setTimeout(
      () => setPhase("done"),
      STRIKE_DELAY_MS + STRIKE_DURATION_MS,
    );

    return () => {
      clearTimeout(strikeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const bewerbungsLink = withTrackingParams(BEWERBUNGS_LINK, searchParams);
  const websiteLink = withTrackingParams(WEBSITE_LINK, searchParams);
  const trackingProps = getTrackingProps(searchParams);

  const handleBewerbenClick = () => track("cta_bewerben_click", trackingProps);
  const handleWebsiteClick = () => track("cta_website_click", trackingProps);

  return (
    <main
      className={`flex min-h-dvh flex-col overflow-hidden transition-colors duration-700 ${
        phase === "done" ? "bg-ac-primary text-ac-cream" : "bg-gray-100 text-gray-900"
      }`}
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-8">
        <AnimatePresence mode="wait">
          {phase !== "done" ? (
            <motion.div
              key="listing"
              className="w-full max-w-sm"
              exit={{ opacity: 0, filter: "blur(8px)", scale: 0.96 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            >
              <ListingCard strike={phase === "striking"} />
            </motion.div>
          ) : (
            <motion.div
              key="reveal"
              className="w-full max-w-sm"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <RevealMessage
                bewerbungsLink={bewerbungsLink}
                websiteLink={websiteLink}
                onBewerbenClick={handleBewerbenClick}
                onWebsiteClick={handleWebsiteClick}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="flex flex-col items-center gap-1 px-5 pb-6 text-center">
        {phase === "done" && (
          <>
            <p className="text-xs text-ac-cream/90">
              Vorschlag für HSM 26/27? (Zwinkersmiley)
            </p>
            <p className="text-[11px] text-ac-cream/80">
              Kein echtes Inserat. Keine Daten wurden erhoben.
            </p>
          </>
        )}
      </footer>
    </main>
  );
}

function StrikeText({
  children,
  strike,
}: {
  children: React.ReactNode;
  strike: boolean;
}) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute left-0 top-1/2 h-[2px] w-full origin-left bg-gray-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: strike ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      />
    </span>
  );
}

function ListingCard({ strike }: { strike: boolean }) {
  const eckdaten: [string, React.ReactNode][] = [
    ["Miete (warm)", <StrikeText key="miete" strike={strike}>500 €</StrikeText>],
    ["Zimmer", "1"],
    ["Wohnfläche", "28 m²"],
    [
      "Lage",
      <StrikeText key="lage" strike={strike}>Schellingstraße, München</StrikeText>,
    ],
    ["Baujahr", "Altbau"],
    ["Verfügbar ab", "sofort"],
  ];

  return (
    <div className="rounded-md border border-gray-300 bg-gray-50 font-listing shadow-sm">
      <div className="flex aspect-[4/3] items-center justify-center border-b border-gray-300 bg-gray-200 text-sm text-gray-400">
        Fotos folgen in Kürze
      </div>
      <div className="p-4">
        <p className="mb-1 text-xs uppercase tracking-wide text-gray-400">
          Wohnungsanzeige · Maxvorstadt
        </p>
        <h1 className="mb-3 text-lg font-semibold text-gray-900">
          <StrikeText strike={strike}>
            1-Zimmer-Altbauwohnung, Schellingstraße
          </StrikeText>
        </h1>
        <table className="w-full border-collapse text-sm">
          <tbody>
            {eckdaten.map(([label, value]) => (
              <tr key={label} className="border-t border-gray-200">
                <th
                  scope="row"
                  className="py-1.5 pr-3 text-left font-normal text-gray-500"
                >
                  {label}
                </th>
                <td className="py-1.5 text-right font-medium text-gray-800">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RevealMessage({
  bewerbungsLink,
  websiteLink,
  onBewerbenClick,
  onWebsiteClick,
}: {
  bewerbungsLink: string;
  websiteLink: string;
  onBewerbenClick: () => void;
  onWebsiteClick: () => void;
}) {
  return (
    <div>
      <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
        500 € in der Schellingstraße.
      </h1>
      <p className="mt-3 text-lg font-medium text-ac-cream/90">
        Du wolltest es glauben. Verstehen wir. Die Wohnung gibt es nicht —
        uns schon.
      </p>
      <p className="mt-4 text-sm leading-relaxed text-ac-cream/80">
        Academy Consult ist die studentische Unternehmensberatung von TUM und
        LMU. Wir prüfen Annahmen, bevor wir sie glauben — in echten Projekten
        für echte Unternehmen.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <a
          href={bewerbungsLink}
          onClick={onBewerbenClick}
          className="rounded-md bg-ac-cream px-5 py-3 text-center font-semibold text-ac-primary transition-colors hover:bg-ac-accent hover:text-ac-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ac-cream"
        >
          Jetzt bewerben
        </a>
        <a
          href={websiteLink}
          onClick={onWebsiteClick}
          className="rounded-md border border-ac-cream/60 px-5 py-3 text-center font-medium text-ac-cream transition-colors hover:border-ac-accent hover:bg-ac-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ac-cream"
        >
          Was wir machen
        </a>
      </div>
    </div>
  );
}
