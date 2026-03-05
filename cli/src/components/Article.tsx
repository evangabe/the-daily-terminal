import React from "react";
import { Box, Text } from "ink";
import { Article as ArticleType } from "../lib/types.js";

interface Props {
  article: ArticleType;
  isSelected?: boolean;
}

export function Article({ article, isSelected = false }: Props) {
  const prefix = isSelected ? "> " : "  ";

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold color={isSelected ? "cyan" : undefined}>
        {prefix}{article.title}
      </Text>
      {article.byline && <Text dimColor>{prefix}{article.byline}</Text>}
      <Text wrap="wrap">{prefix}{article.abstract}</Text>
    </Box>
  );
}
