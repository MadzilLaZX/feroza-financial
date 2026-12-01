/**
 * Image registry. All photographs are licensed under the Unsplash License
 * (free commercial use) and are stock imagery: none of the people shown are
 * Feroza Financial staff or clients. Replace with authorized Feroza photography
 * when it is supplied. Credits: docs/RESEARCH.md#image-credits
 */
export const images = {
  hero: { src: "/images/consultation-documents.jpg", w: 2000, h: 1333,
    alt: "Two people reviewing a printed tax form together at a table, with a pen and phone nearby" },
  bentoTax: { src: "/images/freelancer-living-room.jpg", w: 1600, h: 900,
    alt: "A woman working through her paperwork on a laptop at home" },
  bentoBusiness: { src: "/images/business-partners-office.jpg", w: 1800, h: 1012,
    alt: "Two business owners discussing plans over a laptop in a bright office" },
  bentoInsurance: { src: "/images/family-grandmother-baking.jpg", w: 1600, h: 900,
    alt: "A grandmother and granddaughter baking together at home" },
  tax: { src: "/images/household-letter.jpg", w: 1600, h: 900,
    alt: "A couple smiling as they read a letter together in their kitchen" },
  business: { src: "/images/small-business-florist.jpg", w: 1800, h: 1200,
    alt: "A florist working at the counter of her small flower shop" },
  insurance: { src: "/images/family-grandparent-kitchen.jpg", w: 1800, h: 1201,
    alt: "A grandfather cooking with his grandchildren in a sunlit kitchen" },
  whoFamilies: { src: "/images/family-living-room.jpg", w: 1600, h: 900,
    alt: "Parents and their young son sitting together on a sofa at home" },
  whoStudents: { src: "/images/students-campus.jpg", w: 1600, h: 1068,
    alt: "Students walking through a stone archway on a university campus" },
  whoSelfEmployed: { src: "/images/self-employed-home-office.jpg", w: 1600, h: 900,
    alt: "A self-employed professional working on a laptop in his home office" },
  whoSmallBusiness: { src: "/images/laptop-desk-detail.jpg", w: 1600, h: 900,
    alt: "Hands typing on a laptop at a wooden desk beside a mug and notebook" },
  whoCorporations: { src: "/images/business-review-meeting.jpg", w: 1800, h: 1012,
    alt: "Two colleagues reviewing a document in a modern office" },
  about: { src: "/images/ottawa-parliament-centre-block.jpg", w: 1800, h: 1350,
    alt: "Centre Block and the Peace Tower on Parliament Hill in Ottawa under a partly cloudy sky" },
  aboutDetail: { src: "/images/ottawa-peace-tower.jpg", w: 1400, h: 933,
    alt: "The Peace Tower in Ottawa against a clear blue sky" },
  location: { src: "/images/ottawa-winter-river.jpg", w: 2000, h: 1328,
    alt: "Parliament Hill and the Ottawa River in winter at dusk" },
  finalCta: { src: "/images/ottawa-parliament-dusk.jpg", w: 2400, h: 1600,
    alt: "The Ottawa skyline in silhouette at sunrise over the river" },
} as const;

export type ImageKey = keyof typeof images;
