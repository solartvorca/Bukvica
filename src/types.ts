export interface BukvitsaLetter {
  id: number;
  symbol: string;
  name: string;
  description: string;
  practice: string;
  reflection: string;
  meaning: string[];
  number?: number;
}

export type View = 'daily' | 'birth' | 'reference' | 'letter-detail';
