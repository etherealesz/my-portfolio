export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface CurrentRole {
  role: string;
  org: string;
  since: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  name: string;
  roles: string[];
  city: string;
  coordinates: string;
  timeZone: string;
  tzLabel: string;
  email: string;
  phone: string;
  location: string;
  cv: string;
  cvName: string;
  socials: SocialLink[];
  current: CurrentRole[];
}
