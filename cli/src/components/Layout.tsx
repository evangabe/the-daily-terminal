import React, { useState } from "react";
import { Box, useStdout, useInput } from "ink";
import { Header } from "./Header.js";
import { Section } from "./Section.js";
import { Article, SectionGroup } from "../lib/types.js";

interface Props {
  articles: Article[];
  onSelectArticle?: (article: Article) => void;
}

const MAX_PER_SECTION = 3;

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

export function Layout({ articles, onSelectArticle }: Props) {
  const { stdout } = useStdout();
  const width = stdout?.columns ?? 80;
  const useTwoColumns = width >= 100;

  const sections = groupBySection(articles).slice(0, 8);

  // Build flat list and track section start indices
  const flatArticles: Article[] = [];
  const sectionStartIndices: number[] = [];
  for (const section of sections) {
    sectionStartIndices.push(flatArticles.length);
    flatArticles.push(...section.articles.slice(0, MAX_PER_SECTION));
  }

  const [selectedIndex, setSelectedIndex] = useState(0);

  useInput((input, key) => {
    if (key.upArrow) {
      setSelectedIndex((prev) => Math.max(0, prev - 1));
    } else if (key.downArrow) {
      setSelectedIndex((prev) => Math.min(flatArticles.length - 1, prev + 1));
    } else if (key.return && onSelectArticle && flatArticles[selectedIndex]) {
      onSelectArticle(flatArticles[selectedIndex]);
    }
  });

  const renderSections = (secs: SectionGroup[], startIndices: number[]) =>
    secs.map((section, i) => (
      <Section
        key={section.name}
        name={section.name}
        articles={section.articles}
        maxArticles={MAX_PER_SECTION}
        selectedIndex={selectedIndex}
        startIndex={startIndices[i]}
      />
    ));

  if (!useTwoColumns) {
    return (
      <Box flexDirection="column" width={width}>
        <Header />
        {renderSections(sections, sectionStartIndices)}
      </Box>
    );
  }

  const mid = Math.ceil(sections.length / 2);
  const leftSections = sections.slice(0, mid);
  const rightSections = sections.slice(mid);
  const leftIndices = sectionStartIndices.slice(0, mid);
  const rightIndices = sectionStartIndices.slice(mid);

  return (
    <Box flexDirection="column" width={width}>
      <Header />
      <Box flexDirection="row" width={width}>
        <Box flexDirection="column" width="50%" paddingRight={1}>
          {renderSections(leftSections, leftIndices)}
        </Box>
        <Box flexDirection="column" width="50%" paddingLeft={1}>
          {renderSections(rightSections, rightIndices)}
        </Box>
      </Box>
    </Box>
  );
}
