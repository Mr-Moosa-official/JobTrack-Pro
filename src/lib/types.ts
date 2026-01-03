export const STATUSES = ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Rejected'] as const;

export type Status = (typeof STATUSES)[number];

export type Application = {
  id: string;
  company: string;
  role: string;
  dateApplied: Date;
  status: Status;
};
