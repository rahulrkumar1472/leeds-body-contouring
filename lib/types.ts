export type Treatment = {
  name: string;
  slug: string;
  primaryKeywords: string[];
  relatedTreatmentSlugs: string[];
};

export type TreatmentCategory = {
  name: string;
  slug: string;
  treatments: Treatment[];
};

export type TreatmentsData = {
  categories: TreatmentCategory[];
};

export type BlogFrontmatter = {
  title: string;
  slug: string;
  description: string;
  date: string;
  primaryKeyword: string;
  cluster: string;
  internalLinks: string[];
  readingTime: string;
};

export type BlogPostSummary = BlogFrontmatter & {
  content: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};
