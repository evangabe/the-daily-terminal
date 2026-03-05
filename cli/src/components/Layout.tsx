import React from "react";
import { Box, useStdout } from "ink";
import { Header } from "./Header.js";
import { Section } from "./Section.js";
import { Article, SectionGroup } from "../lib/types.js";

interface Props {
  articles: Article[];
}

function groupBySection(articles: Article[]): SectionGroup[] {
  const map = new Map<string, Article[]>();

  for (const article of articles) {
    const section = article.section || "General";
    if (!map.has(section)) {
      map.set(section, []);
    }
    map.get(section)!.push(article);
  }

  return Array.from(map.entries()).map(([name, articles]) => ({
    name,
    articles,
  }));
}

export function Layout({ articles }: Props) {
  const { stdout } = useStdout();
  const width = stdout?.columns ?? 80;
  const useColumns = width >= 120;

  const sections = groupBySection(articles).slice(0, 8);

  if (!useColumns) {
    return (
      <Box flexDirection="column">
        <Header />
        {sections.map((section) => (
          <Section
            key={section.name}
            name={section.name}
            articles={section.articles}
            maxArticles={3}
          />
        ))}
      </Box>
    );
  }

  const mid = Math.ceil(sections.length / 2);
  const left = sections.slice(0, mid);
  const right = sections.slice(mid);

  return (
    <Box flexDirection="column">
      <Header />
      <Box flexDirection="row">
        <Box flexDirection="column" width="50%" paddingRight={1}>
          {left.map((section) => (
            <Section
              key={section.name}
              name={section.name}
              articles={section.articles}
              maxArticles={3}
            />
          ))}
        </Box>
        <Box flexDirection="column" width="50%" paddingLeft={1}>
          {right.map((section) => (
            <Section
              key={section.name}
              name={section.name}
              articles={section.articles}
              maxArticles={3}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
