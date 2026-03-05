package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"

	"newspaper-server/nyt"
)

type Config struct {
	NYTAPIKey string `json:"nyt_api_key"`
}

type Output struct {
	Articles []nyt.Article `json:"articles"`
}

type ErrorOutput struct {
	Error string `json:"error"`
}

func exitWithError(msg string) {
	out, _ := json.Marshal(ErrorOutput{Error: msg})
	fmt.Fprintln(os.Stderr, string(out))
	os.Exit(1)
}

func main() {
	// Handle fetch-article subcommand
	if len(os.Args) > 2 && os.Args[1] == "fetch-article" {
		articleURL := os.Args[2]
		result, err := nyt.FetchArticleContent(articleURL)
		if err != nil {
			exitWithError(err.Error())
		}
		enc := json.NewEncoder(os.Stdout)
		enc.SetIndent("", "  ")
		if err := enc.Encode(result); err != nil {
			exitWithError("Failed to encode output: " + err.Error())
		}
		return
	}

	section := "home"
	if len(os.Args) > 1 {
		section = os.Args[1]
	}

	configPath := filepath.Join(os.Getenv("HOME"), ".newspaper", "config.json")
	if len(os.Args) > 3 && os.Args[2] == "--config" {
		configPath = os.Args[3]
	}

	data, err := os.ReadFile(configPath)
	if err != nil {
		exitWithError("No config found. Run `newspaper connect nyt` first.")
	}

	var config Config
	if err := json.Unmarshal(data, &config); err != nil {
		exitWithError("Invalid config file: " + err.Error())
	}

	if config.NYTAPIKey == "" {
		exitWithError("No NYT API key configured. Run `newspaper connect nyt` first.")
	}

	articles, err := nyt.FetchTopStories(config.NYTAPIKey, section)
	if err != nil {
		exitWithError(err.Error())
	}

	output := Output{Articles: articles}
	enc := json.NewEncoder(os.Stdout)
	enc.SetIndent("", "  ")
	if err := enc.Encode(output); err != nil {
		exitWithError("Failed to encode output: " + err.Error())
	}
}
