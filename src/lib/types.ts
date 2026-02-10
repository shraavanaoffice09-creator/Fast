export type EventRecord = {
  id: string;
  name: string;
  sport_type: string;
  start_time: string;
  description: string | null;
  venues: string[] | null;
  created_at?: string;
  user_id?: string;
};
