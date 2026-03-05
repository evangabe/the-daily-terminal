package nyt

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"golang.org/x/net/html"
)

// Junk patterns to filter from scraped content
var junkPatterns = []string{
	"Advertisement",
	"SKIP ADVERTISEMENT",
	"Already a subscriber",
	"Want all of The Times",
	"Log in",
	"Subscribe.",
	"checking your access",
	"verify access",
	"enable JavaScript",
	"Reader mode",
	"We are having trouble",
	"Related Content",
	"Thank you for your patience",
	"preview view",
}

var multiNewline = regexp.MustCompile(`\n{3,}`)
var multiSpace = regexp.MustCompile(`[ \t]{2,}`)

func FetchArticleContent(rawURL string) (*ArticleContent, error) {
	req, err := http.NewRequest("GET", rawURL, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}
	req.Header.Set("User-Agent", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
	req.Header.Set("Accept", "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8")
	req.Header.Set("Accept-Language", "en-US,en;q=0.9")

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("failed to fetch article: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("article returned status %d", resp.StatusCode)
	}

	doc, err := html.Parse(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to parse HTML: %w", err)
	}

	title := extractMetaContent(doc, "og:title")
	byline := extractMetaContent(doc, "byl")

	// Extract paragraphs from <p> tags within the article body
	content := extractArticleParagraphs(doc)
	content = cleanContent(content)

	return &ArticleContent{
		Title:   title,
		Byline:  byline,
		Content: content,
	}, nil
}

func extractMetaContent(n *html.Node, property string) string {
	if n.Type == html.ElementNode && n.Data == "meta" {
		var prop, content string
		for _, attr := range n.Attr {
			if (attr.Key == "property" || attr.Key == "name") && attr.Val == property {
				prop = attr.Val
			}
			if attr.Key == "content" {
				content = attr.Val
			}
		}
		if prop != "" && content != "" {
			return content
		}
	}
	for c := n.FirstChild; c != nil; c = c.NextSibling {
		if result := extractMetaContent(c, property); result != "" {
			return result
		}
	}
	return ""
}

// extractArticleParagraphs finds <p> tags within <article> or <section name="articleBody">
// and returns only substantive paragraphs.
func extractArticleParagraphs(doc *html.Node) string {
	root := findArticleNode(doc)
	if root == nil {
		root = doc
	}

	var paragraphs []string
	var walk func(*html.Node)
	walk = func(n *html.Node) {
		if n.Type == html.ElementNode && n.Data == "p" {
			text := strings.TrimSpace(collectParagraphText(n))
			if len(text) > 30 && !isJunk(text) {
				paragraphs = append(paragraphs, text)
			}
			return // don't recurse into <p> children
		}
		for c := n.FirstChild; c != nil; c = c.NextSibling {
			walk(c)
		}
	}
	walk(root)
	return strings.Join(paragraphs, "\n\n")
}

func findArticleNode(n *html.Node) *html.Node {
	if n.Type == html.ElementNode {
		if n.Data == "article" {
			return n
		}
		if n.Data == "section" {
			for _, attr := range n.Attr {
				if attr.Key == "name" && attr.Val == "articleBody" {
					return n
				}
			}
		}
	}
	for c := n.FirstChild; c != nil; c = c.NextSibling {
		if result := findArticleNode(c); result != nil {
			return result
		}
	}
	return nil
}

// collectParagraphText extracts clean text from within a <p> element,
// skipping script/style/svg nodes.
func collectParagraphText(n *html.Node) string {
	if n.Type == html.TextNode {
		return n.Data
	}
	if n.Type == html.ElementNode {
		// Skip non-text elements
		switch n.Data {
		case "script", "style", "svg", "noscript", "button", "img", "figure", "figcaption":
			return ""
		}
	}
	var sb strings.Builder
	for c := n.FirstChild; c != nil; c = c.NextSibling {
		sb.WriteString(collectParagraphText(c))
	}
	return sb.String()
}

func isJunk(text string) bool {
	lower := strings.ToLower(text)
	for _, pattern := range junkPatterns {
		if strings.Contains(lower, strings.ToLower(pattern)) {
			return true
		}
	}
	return false
}

func cleanContent(content string) string {
	// Collapse multiple newlines to double
	content = multiNewline.ReplaceAllString(content, "\n\n")
	// Clean up lines: trim each line, collapse inline whitespace
	lines := strings.Split(content, "\n")
	var cleaned []string
	for _, line := range lines {
		line = strings.TrimSpace(line)
		line = multiSpace.ReplaceAllString(line, " ")
		cleaned = append(cleaned, line)
	}
	content = strings.Join(cleaned, "\n")
	// Final trim
	content = strings.TrimSpace(content)
	return content
}
