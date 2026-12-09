// ← عدّل بيانات النشاط هنا / Edit your business details here. Empty = shown as "to be added".
export const site = {
  whatsapp: "962790944144", // international format, digits only: 9627XXXXXXXX
  phone: "+962 79 094 4144", // e.g. +962 7X XXX XXXX
  email: "",
  instagram: "https://www.instagram.com/simple_flowers.and.gifts/", // full URL
  facebook: "", // full URL
  address: {
    ar: "عرض موقع المتجر على خرائط Google",
    en: "View the shop on Google Maps",
  },
  map: "https://www.google.com/maps/place/31.9419231,35.9677811/@31.9419231,35.9677811,17z",
  mapEmbed:
    "https://maps.google.com/maps?q=31.9419231,35.9677811&z=16&output=embed",
  formEndpoint: "", // optional: URL that accepts a JSON POST (Formspree etc.). Empty = send via WhatsApp.
};
export const waLink = (text) =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
    : null;
