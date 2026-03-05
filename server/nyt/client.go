package nyt

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
)

func FetchTopStories(apiKey, section string) ([]Article, error) {
	url := fmt.Sprintf("https://api.nytimes.com/svc/topstories/v2/%s.json?api-key=%s", section, apiKey)

	resp, err := http.Get(url)
	if err != nil {
		return nil, fmt.Errorf("request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("NYT API returned %d: %s", resp.StatusCode, string(body))
	}

	var result TopStoriesResponse
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, fmt.Errorf("failed to parse response: %w", err)
	}

	return result.Results, nil
}
