import React from "react";
import { Box, Text } from "ink";
import { Article as ArticleType } from "../lib/types.js";

interface Props {
  article: ArticleType;
}

export function Article({ article }: Props) {
  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold>{article.title}</Text>
      {article.byline && <Text dimColor>{article.byline}</Text>}
      <Text wrap="wrap">{article.abstract}</Text>
    </Box>
  );
}
