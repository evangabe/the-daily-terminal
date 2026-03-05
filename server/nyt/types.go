package nyt

type TopStoriesResponse struct {
	Status     string    `json:"status"`
	Section    string    `json:"section"`
	NumResults int       `json:"num_results"`
	Results    []Article `json:"results"`
}

type Article struct {
	Section       string `json:"section"`
	Subsection    string `json:"subsection"`
	Title         string `json:"title"`
	Abstract      string `json:"abstract"`
	URL           string `json:"url"`
	Byline        string `json:"byline"`
	PublishedDate string `json:"published_date"`
	Kicker        string `json:"kicker"`
}

type ArticleContent struct {
	Title   string `json:"title"`
	Byline  string `json:"byline"`
	Content string `json:"content"`
}
