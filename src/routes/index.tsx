import { createFileRoute } from "@tanstack/react-router";
import { PubHome } from "@/components/PubHome";

export const Route = createFileRoute("/")({
  component: PubHome,
  head: () => ({
    meta: [
      { title: "J. Reilly's — Traditional Irish Pub in Kingsbury, London" },
      {
        name: "description",
        content:
          "J. Reilly's is a heritage Irish pub in Kingsbury Circle, London. Guinness, hearty Irish fare, live trad music, sports and good craic. Reserve a table today.",
      },
      { property: "og:title", content: "J. Reilly's — Traditional Irish Pub, Kingsbury" },
      {
        property: "og:description",
        content: "Traditional Irish fare & good craic in the heart of Kingsbury. Live music, sports and a perfectly poured pint.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});
