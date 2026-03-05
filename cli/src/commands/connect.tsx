import React, { useState } from "react";
import { Box, Text, useApp } from "ink";
import TextInput from "ink-text-input";
import { readConfig, writeConfig } from "../lib/config.js";

export function Connect() {
  const { exit } = useApp();
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (value: string) => {
    if (!value.trim()) return;

    const config = readConfig();
    config.nyt_api_key = value.trim();
    writeConfig(config);
    setSaved(true);

    setTimeout(() => exit(), 500);
  };

  if (saved) {
    return (
      <Box flexDirection="column" paddingX={1}>
        <Text color="green">NYT API key saved to ~/.newspaper/config.json</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" paddingX={1}>
      <Text bold>Connect your NYT account</Text>
      <Text dimColor>
        Get your API key at https://developer.nytimes.com/
      </Text>
      <Box marginTop={1}>
        <Text>API Key: </Text>
        <TextInput value={apiKey} onChange={setApiKey} onSubmit={handleSubmit} />
      </Box>
    </Box>
  );
}
