export const site = {
  name: "Katana Webstudios",
  shortName: "KATANA",
  description:
    "Katana Webstudios designs sharp, high-converting digital experiences for ambitious businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://katanawebstudios.com",
  email: process.env.CONTACT_EMAIL || "contact@katanawebstudios.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917656945023",
  social: {
    instagram: "https://www.instagram.com/katanawebstudios?stkn=MTV3dWtpMWdwdnpyZg==",
    linkedin: "https://www.linkedin.com/company/katana-web-studios/",
  },
} as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const services = [
  {
    number: "01",
    title: "Web design & development",
    summary: "Distinctive, fast websites that make your business impossible to ignore.",
    detail: "Strategy, UX, visual direction, development, CMS-ready architecture, and launch support.",
  },
  {
    number: "02",
    title: "Website maintenance & optimization",
    summary: "Keep your website performing at its best with ongoing care, regular maintenance and optimization.",
    detail: "website audits, website updates, bug fixes, SEO improvement, performance optimization, security monitoring, and content updates.",
  },
  {
    number: "03",
    title: "Social media management & marketing",
    summary: "Strengthen your online presence and grow your audience with strategic social media management and marketing.",
    detail: "Social media strategy, content creation, scheduling and posting, community engagement, analytics and reporting, and paid advertising campaigns.",
  },
] as const;

export const work = [
  {
    slug: "fitzone",
    client: "Fitzone",
    category: "Fitness · Website",
    title: "Built for every next rep.",
    description: "A high-energy gym website that turns motivation into membership.",
    type: "fitzone",
    url: "https://jyoti-gym-website.netlify.app/",
  },
  {
    slug: "Lumeas-Skincare",
    client: "Lumeas-Skincare",
    category: "Skincare · Ecommerce",
    title: "Skincare with a softer edge.",
    description: "A refined ecommerce experience for modern skincare essentials.",
    type: "morrow",
    url: "https://lumeas.netlify.app/",
  },
   {
    slug: "rukidsclub",
    client: "Rukids Club",
    category: "Education · Online community",
    title: "Learning without borders.",
    description: "A playful digital club for Russian-speaking children.",
    type: "rukidsclub",
    url: "https://rukidsclub.com/",
  },
  {
    slug: "guywp",
    client: "GuyWP",
    category: "Professional services · Website",
    title: "Expertise, made clear.",
    description: "A focused online presence for a trusted WordPress professional.",
    type: "guywp",
    url: "https://guywp.com/",
  },
    {
    slug: "capitalmintmarkets",
    client: "Capital Mint Markets",
    category: "Fintech · Backend platform",
    title: "Markets move. Mint is ready.",
    description: "Backend systems for a modern global trading platform. (Only the backend was handled by us, the frontend was handled by the client.)",
    type: "capitalmintmarkets",
    url: "https://capitalmintmarkets.com/",
  },
] as const;

export function whatsappUrl(message = "Hi Katana Webstudios, I'd like to discuss a new website project.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
