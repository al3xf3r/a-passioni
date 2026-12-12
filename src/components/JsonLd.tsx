import { BASE_URL } from "@/lib/seo";
import { NEXT_EVENT } from "@/lib/event";

const ORG = {
  "@type": "NGO",
  "@id": `${BASE_URL}/#org`,
  name: "Associazione A Passioni",
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo.webp`,
  email: "s.rappresentazionefrancavilla@gmail.com",
  foundingDate: "2023-01",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Alessandro Volta, 14",
    postalCode: "98034",
    addressLocality: "Francavilla di Sicilia",
    addressRegion: "ME",
    addressCountry: "IT",
  },
  sameAs: [
    "https://www.facebook.com/sacrarappresentazionefrancavilladisicilia/",
    "https://www.instagram.com/s.rappresentazionefrancavilla",
    "https://www.youtube.com/@AssociazioneaPASSIONI",
  ],
};

function Script({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function OrganizationJsonLd() {
  return <Script data={{ "@context": "https://schema.org", ...ORG }} />;
}

export function EventJsonLd({ lang = "it" }: { lang?: "it" | "en" }) {
  const start = new Date(NEXT_EVENT.start);
  const end = new Date(start.getTime() + NEXT_EVENT.durationHours * 3600 * 1000);
  const url = lang === "it" ? `${BASE_URL}/eventi/sacra-rappresentazione` : `${BASE_URL}/en/eventi/sacra-rappresentazione`;
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "Event",
        name: lang === "it" ? NEXT_EVENT.nameIt : NEXT_EVENT.nameEn,
        description:
          lang === "it"
            ? "La Sacra Rappresentazione della Passione di Cristo nel borgo antico di Francavilla di Sicilia, una tradizione dal 1790."
            : "The Sacred Representation of the Passion of Christ in the old town of Francavilla di Sicilia, a tradition since 1790.",
        startDate: NEXT_EVENT.start,
        endDate: end.toISOString(),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        inLanguage: "it",
        url,
        image: [`${BASE_URL}/images/og-passioni.jpg`],
        location: {
          "@type": "Place",
          name: "Borgo antico di Francavilla di Sicilia",
          address: { "@type": "PostalAddress", addressLocality: "Francavilla di Sicilia", postalCode: "98034", addressRegion: "ME", addressCountry: "IT" },
        },
        organizer: { "@type": "Organization", name: ORG.name, url: BASE_URL },
      }}
    />
  );
}
