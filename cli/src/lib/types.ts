export interface Article {
  section: string;
  subsection: string;
  title: string;
  abstract: string;
  url: string;
  byline: string;
  published_date: string;
  kicker: string;
}

export interface SectionGroup {
  name: string;
  articles: Article[];
}

export interface ArticleContent {
  title: string;
  byline: string;
  content: string;
}

export interface Config {
  nyt_api_key?: string;
  default_sections?: string[];
}
