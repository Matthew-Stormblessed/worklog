export type Category = {
  id: string;
  user_id: string;
  name: string;
  is_preset: boolean;
  created_at: string;
};

export type Entry = {
  id: string;
  user_id: string;
  date: string;
  category: string;
  tags: string[];
  project: string | null;
  impact: string | null;
  body: string | null;
  created_at: string;
  updated_at: string;
};

export type EntryFilters = {
  search?: string;
  category?: string;
  tag?: string;
  project?: string;
  dateFrom?: string;
  dateTo?: string;
};
