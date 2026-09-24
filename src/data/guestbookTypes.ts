export type GuestbookEntry = {
  id: string;
  name: string;
  role?: string;
  message: string;
  website?: string;
  github?: string;
  linkedin?: string;
  created_at: string;
  status: 'pending' | 'approved' | 'rejected';
};
