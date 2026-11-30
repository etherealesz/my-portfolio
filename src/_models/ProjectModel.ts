interface BaseProject {
  title: string;
  kind: string;
  context?: string;
  description: string;
  responsibilities?: string[];
  stack: string[];
  metric?: string;
}

export interface PublicProject extends BaseProject {
  internal?: false;
  image: string;
  link: string;
  linkText: string;
}

export interface InternalProject extends BaseProject {
  internal: true;
}

export type Project = PublicProject | InternalProject;
