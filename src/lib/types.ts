export type Project = {
  slug: string;
  title: string;
  description: string;
  link: string;
  technologies: string[];
  embed?: {
    src: string;
    title: string;
    height?: number;
  };
  image?: {
    src: string;
    alt: string;
  };
};
