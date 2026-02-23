export const siteConfig = {
  name: "Leeds Body Contouring",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.leedsbodycontouring.co.uk",
  description:
    "Non-surgical body contouring, fat reduction & skin tightening in Leeds.",
  tagline:
    "Non-surgical body contouring, fat reduction & skin tightening in Leeds",
  address: {
    line1: "Tunstall Road",
    city: "Leeds",
    postcode: "LS11 5HL",
    country: "United Kingdom"
  },
  contact: {
    phoneDisplay: "0113 323 4896",
    phoneE164: "+441133234896",
    telHref: "tel:+441133234896",
    whatsappDisplay: "+44 7886 084321",
    whatsappE164: "+447886084321",
    whatsappHref:
      "https://wa.me/447886084321?text=Hi%2C%20i%27d%20like%20to%20find%20out%20about%20your%20services%20in%20your%20Leeds%20Clinic.",
    whatsappPresetMessage:
      "Hi, i'd like to find out about your services in your Leeds Clinic."
  },
  nav: [
    { label: "Treatments", href: "/treatments" },
    { label: "Leeds Clinic", href: "/leeds" },
    { label: "Prices", href: "/prices" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" }
  ],
  areasServed: [
    "Leeds City Centre",
    "Holbeck",
    "Hunslet",
    "Beeston",
    "Headingley",
    "Chapel Allerton",
    "Roundhay",
    "Pudsey",
    "Morley",
    "Armley",
    "Bramley",
    "Horsforth",
    "Kirkstall"
  ],
  googleMapsQuery: "Leeds Body Contouring, Tunstall Road, Leeds, LS11 5HL",
  disclaimer:
    "Results vary by individual. Information on this website is for general guidance and does not replace professional advice."
} as const;

export const defaultImage =
  "https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg";

export const heroVideo = {
  desktop:
    "https://videos.pexels.com/video-files/3998265/3998265-hd_1920_1080_25fps.mp4",
  mobile: "https://videos.pexels.com/video-files/3998265/3998265-hd_1280_720_25fps.mp4",
  poster: defaultImage
};

export const treatmentAnchors = [
  "overview",
  "how-it-works",
  "benefits",
  "areas-treated",
  "results-timeline",
  "how-many-sessions",
  "pricing",
  "who-is-it-for",
  "faqs",
  "book"
] as const;
