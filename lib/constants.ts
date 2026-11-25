// Globalne konstante sajta
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://adaptacijastanovanis.com";

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME ?? "Adaptacije Stanova Niš";

export const SITE_DESCRIPTION =
  "Profesionalne adaptacije stanova i renoviranje kupatila u Nišu. Keramika, voda i kanalizacija, elektroinstalacije, molerski i gipsarski radovi. Sistem ključ u ruke. Besplatna procena.";

export const CONTACT = {
  phone: "064/22232482",
  phoneHref: "tel:+3816422232482",
  whatsapp: "https://wa.me/3816422232482",
  viber: "viber://chat?number=%2B3816422232482",
};

export const NAV_LINKS = [
  { label: "Početna", href: "/" },
  { label: "Usluge", href: "/usluge" },
  { label: "Rušenje", href: "/rusenje" },
  { label: "O Nama", href: "/o-nama" },
  { label: "Kontakt", href: "/kontakt" },
];
