import React from "react";
import { Box, Text } from "ink";
import { Article } from "./Article.js";
import { Article as ArticleType } from "../lib/types.js";

interface Props {
  name: string;
  articles: ArticleType[];
  maxArticles?: number;
  selectedIndex?: number;
  startIndex?: number;
}

export function Section({ name, articles, maxArticles = 4, selectedIndex = -1, startIndex = 0 }: Props) {
  const displayed = articles.slice(0, maxArticles);

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Box marginBottom={1}>
        <Text bold underline>
          {name.toUpperCase()}
        </Text>
      </Box>
      {displayed.map((article, i) => (
        <Article
          key={i}
          article={article}
          isSelected={startIndex + i === selectedIndex}
        />
      ))}
    </Box>
  );
}
