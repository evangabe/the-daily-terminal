import React from "react";
import { Box, Text } from "ink";

export function Header() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Box
      flexDirection="column"
      alignItems="center"
      borderStyle="double"
      paddingX={4}
      paddingY={1}
      marginBottom={1}
    >
      <Text bold>THE DAILY TERMINAL</Text>
      <Text dimColor>{dateStr}</Text>
    </Box>
  );
}
