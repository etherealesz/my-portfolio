export interface Job {
  org: string;
  orgNote?: string;
  role: string;
  period: string;
  current?: boolean;
  stack: string[];
  points: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  gpa: string;
  gpaMax: string;
}
