import React, { useEffect, useState } from "react";
import { Box, Text } from "ink";
import Spinner from "ink-spinner";
import { Layout } from "../components/Layout.js";
import { fetchArticles } from "../lib/fetcher.js";
import { Article } from "../lib/types.js";

interface Props {
  section?: string;
}

export function Read({ section = "home" }: Props) {
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchArticles(section)
      .then(setArticles)
      .catch((err: Error) => setError(err.message));
  }, [section]);

  if (error) {
    return (
      <Box paddingX={1}>
        <Text color="red">Error: {error}</Text>
      </Box>
    );
  }

  if (!articles) {
    return (
      <Box paddingX={1}>
        <Text>
          <Spinner type="dots" />{" "}
          Fetching stories from NYT...
        </Text>
      </Box>
    );
  }

  if (articles.length === 0) {
    return (
      <Box paddingX={1}>
        <Text dimColor>No articles found for section: {section}</Text>
      </Box>
    );
  }

  return <Layout articles={articles} />;
}
