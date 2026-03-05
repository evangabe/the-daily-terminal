import React, { useEffect, useState } from "react";
import { Box, Text } from "ink";
import Spinner from "ink-spinner";
import { Layout } from "../components/Layout.js";
import { ArticleDetail } from "../components/ArticleDetail.js";
import { fetchArticles, fetchFullArticle } from "../lib/fetcher.js";
import { Article, ArticleContent } from "../lib/types.js";

interface Props {
  section?: string;
}

type ViewState = "LIST_VIEW" | "LOADING_ARTICLE" | "ARTICLE_VIEW";

export function Read({ section = "home" }: Props) {
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [viewState, setViewState] = useState<ViewState>("LIST_VIEW");
  const [articleContent, setArticleContent] = useState<ArticleContent | null>(null);

  useEffect(() => {
    fetchArticles(section)
      .then(setArticles)
      .catch((err: Error) => setError(err.message));
  }, [section]);

  const handleSelectArticle = (article: Article) => {
    setViewState("LOADING_ARTICLE");
    fetchFullArticle(article.url)
      .then((content) => {
        setArticleContent(content);
        setViewState("ARTICLE_VIEW");
      })
      .catch((err: Error) => {
        setError(err.message);
        setViewState("LIST_VIEW");
      });
  };

  const handleBack = () => {
    setViewState("LIST_VIEW");
    setArticleContent(null);
  };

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

  if (viewState === "LOADING_ARTICLE") {
    return (
      <Box paddingX={1}>
        <Text>
          <Spinner type="dots" />{" "}
          Loading article...
        </Text>
      </Box>
    );
  }

  if (viewState === "ARTICLE_VIEW" && articleContent) {
    return <ArticleDetail article={articleContent} onBack={handleBack} />;
  }

  return <Layout articles={articles} onSelectArticle={handleSelectArticle} />;
}
