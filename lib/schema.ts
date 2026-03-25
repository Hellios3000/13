export const getLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "CleaningService",
  "name": "CleanKyiv Pro",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "вул. Хрещатик, 1",
    "addressLocality": "Київ",
    "postalCode": "01001",
    "addressCountry": "UA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "50.4501",
    "longitude": "30.5234"
  },
  "telephone": "+380440000000",
  "priceRange": "$$",
  "image": "https://picsum.photos/seed/cleaning-kyiv/800/600",
  "areaServed": "Kyiv, Ukraine"
});