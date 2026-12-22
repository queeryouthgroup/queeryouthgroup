import { groq } from 'next-sanity'
import { defineQuery } from 'next-sanity';
import { PortableTextBlock } from '@portabletext/types'

// Define types for your posts
export interface SanityPost {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  body: PortableTextBlock[]; // Properly typed PortableText content
  mainImage?: {
    asset: {
      _ref: string;
    };
    alt?: string;
  };
  _createdAt: string;
  _updatedAt: string;
  language?: string;
  author?: {
    name: string;
    image?: {
      asset: {
        _ref: string;
      };
    };
  };
}

// Query for getting posts by slug with locale fallback
export const getPostBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    body,
    mainImage,
    _createdAt,
    _updatedAt,
    language,
    author->{
      name,
      image
    }
  }
`

// Alternative: if you want to get multiple posts at once
export const getPostsBySlugPrefixQuery = groq`
  *[_type == "post" && slug.current match $slugPattern] | order(language asc) {
    _id,
    title,
    slug,
    body,
    mainImage,
    language,
    _createdAt,
    _updatedAt
  }
`

// Teampage query 
export const TEAM_PAGE_QUERY = defineQuery(`
  *[_type == "teamPage" && slug.current == $slug][0]{
    title,
    sections[]{
      sectionTitle,
      members[]->{
        name,
        role,
        pronoun,
        email,
        "image": image.asset->url
      }
    }
  }
`);

// for Team Page
export interface TeamMember {
  name: string;
  role?: string;
  pronoun?: string;
  email?: string;
  image?: string;
}

export interface TeamSection {
  sectionTitle?: string;
  members: TeamMember[];
}

export interface TeamPageData {
  title: string;
  sections: TeamSection[];
}

// About page query (aboutPage document). Text is picked for $locale, falling back to English.
export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_type == "aboutPage"][0]{
    "introduction": {
      "title": coalesce(introduction.title[$locale], introduction.title.en),
      "body": coalesce(introduction.body[$locale], introduction.body.en)
    },
    "logo": {
      "title": coalesce(logo.title[$locale], logo.title.en),
      "body": coalesce(logo.body[$locale], logo.body.en)
    },
    "history": {
      "title": coalesce(history.title[$locale], history.title.en),
      "body": coalesce(history.body[$locale], history.body.en)
    },
    "objective": {
      "title": coalesce(objective.title[$locale], objective.title.en),
      "body": coalesce(objective.body[$locale], objective.body.en)
    }
  }
`);

// for About Page
export interface AboutSection {
  title?: string;
  body?: PortableTextBlock[];
}

export interface AboutPageData {
  introduction?: AboutSection;
  logo?: AboutSection;
  history?: AboutSection;
  objective?: AboutSection;
}

// Positions in one group ("board" or "staff"), with the people who hold them
export const POSITIONS_QUERY = defineQuery(`
  *[_type == "position" && group == $group] | order(order asc){
    _id,
    "title": coalesce(title[$locale], title.en),
    department,
    "people": heldBy[]->{
      _id,
      "name": coalesce(name[$locale], name.en),
      pronoun,
      email,
      "image": photo.asset->url
    }
  }
`);

// People marked as alumni
export const ALUMNI_QUERY = defineQuery(`
  *[_type == "person" && alumni == true] | order(name.en asc){
    _id,
    "name": coalesce(name[$locale], name.en),
    pronoun,
    email,
    "image": photo.asset->url
  }
`);

// for Board, Staff and Alumni pages
export interface PersonData {
  _id: string;
  name: string;
  pronoun?: string;
  email?: string;
  image?: string;
}

export interface PositionData {
  _id: string;
  title: string;
  department?: string;
  people: PersonData[] | null;
}
