"use client";
// "use client" jest niezbędne — sanity.config.ts używa React.createContext
// które działa tylko po stronie przeglądarki, nie na serwerze (RSC)
// Dlatego NIE możemy tu eksportować metadata/viewport (to są Server Component exports)

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
