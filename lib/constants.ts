// Globalne konstante sajta
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://adaptacijastanovanis.com";

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME ?? "Adaptacije Stanova Niš";

export const SITE_DESCRIPTION =
  "Profesionalne adaptacije stanova i renoviranje kupatila u Nišu. Keramika, voda i kanalizacija, elektroinstalacije, molerski i gipsarski radovi. Sistem ključ u ruke. Besplatna procena.";

export const CONTACT = {
  phone: "063/460-010",
  phoneHref: "tel:+38163460010",
  email: "mirkomuskic@gmail.com",
  emailHref: "mailto:mirkomuskic@gmail.com",
  whatsapp: "https://wa.me/38163460010",
  viber: "viber://chat?number=%2B38163460010",
};

export const NAV_LINKS = [
  { label: "Početna", href: "/" },
  { label: "Usluge", href: "/usluge" },
  { label: "Rušenje", href: "/rusenje" },
  { label: "O Nama", href: "/o-nama" },
  { label: "Kontakt", href: "/kontakt" },
];
