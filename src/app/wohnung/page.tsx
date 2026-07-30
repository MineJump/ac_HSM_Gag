import type { Metadata } from "next";
import { Suspense } from "react";
import { Reveal } from "./reveal";
import { SITE_TITLE, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/wohnung`,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/wohnung`,
    siteName: "Wohnungsanzeigen",
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function WohnungPage() {
  return (
    <Suspense fallback={null}>
      <Reveal />
    </Suspense>
  );
}
