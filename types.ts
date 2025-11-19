export interface Scripture {
  text: string;
  reference: string;
  note?: string;
}

export interface PrincipleData {
  title: string;
  userContext: string; // e.g. "Submitted by: Anonymous, 42, CA"
  shortAnswer: string;
  scriptures: Scripture[];
  tags: string[];
  domains: string[];
  actionItems: string[];
  sevenDayPlan: string[];
  boundary: string;
}

export interface CategoryItem {
  id: string;
  type: 'question' | 'principle';
  title: string;
  preview: string;
  tags: string[];
}

export interface CategoryData {
  topic: string;
  description: string;
  items: CategoryItem[];
}