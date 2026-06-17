export type Ward = "Menengai West" | "Visoi" | "Mosop" | "Solai" | "Rongai";

export const WARD_SUBLOCATIONS: Record<Ward, string[]> = {
  "Menengai West": ["Kampi Ya Moto", "Rafiki", "Menengai", "Rongai Junction", "Amalo"],
  "Visoi": ["Lengenet", "Visoi", "Gari", "Kariandusi", "Kiamunyi B"],
  "Mosop": ["Mosop", "Sores", "Kipreres", "Kabarak", "Miti Mingi"],
  "Solai": ["Solai", "Ruhiri", "Patel", "Koibatek", "Arimi"],
  "Rongai": ["Rongai Town", "Salgaa", "Boror", "Maji Mazuri", "Karinga"]
};

export interface YouthRegistrationInput {
  name: string;
  ward: Ward;
  sublocation: string;
  phoneNumber: string;
  age: number;
}

export type OpportunityCategory = "jobs" | "scholarships" | "tenders" | "attachment" | "training" | "government programs";

export interface Opportunity {
  id: string;
  title: string;
  category: OpportunityCategory;
  organization: string;
  location: string;
  description: string;
  deadline: string;
  requirements: string[];
  link?: string;
  featured?: boolean;
}

export type TalentCategory = "music" | "football" | "businesses" | "art" | "photography";

export interface Talent {
  id: string;
  name: string;
  category: TalentCategory;
  title: string;
  description: string;
  avatarUrl: string;
  portfolioUrl?: string;
  location: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
}

export type TopicCategory = "Drug abuse solution" | "agriculture" | "business idea" | "leadership" | "mentalhealth" | "education";

export interface Topic {
  id: string;
  title: string;
  category: TopicCategory;
  summary: string;
  author: string;
  date: string;
  readTime: string;
  content: string;
  likes: number;
  commentsCount: number;
}
