import React from "react";
import { Box, Text, useInput } from "ink";
import { ArticleContent } from "../lib/types.js";

interface Props {
  article: ArticleContent;
  onBack: () => void;
}

export function ArticleDetail({ article, onBack }: Props) {
  useInput((input, key) => {
    if (key.escape || input === "q") {
      onBack();
    }
  });

  return (
    <Box flexDirection="column" paddingX={2}>
      <Box marginBottom={1} flexDirection="column">
        <Text bold>{article.title}</Text>
        {article.byline && <Text dimColor>{article.byline}</Text>}
      </Box>
      <Box marginBottom={1}>
        <Text dimColor>Press ESC or q to go back</Text>
      </Box>
      <Text wrap="wrap">{article.content}</Text>
    </Box>
  );
}
