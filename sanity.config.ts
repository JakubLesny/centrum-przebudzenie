import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";

// Tu wklejasz swoje dane z sanity.io/manage
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export default defineConfig({
  basePath: "/studio", // Sanity Studio będzie dostępne pod /studio
  projectId,
  dataset,
  title: "Centrum Przebudzenie",
  schema: {
    types: schemaTypes,
  },
  plugins: [
    structureTool(),
    visionTool(), // Pozwala testować zapytania GROQ bezpośrednio w Studio
  ],
});
