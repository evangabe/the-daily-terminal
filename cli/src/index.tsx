import React from "react";
import { render, Box, Text } from "ink";
import meow from "meow";
import { Connect } from "./commands/connect.js";
import { Read } from "./commands/read.js";

const cli = meow(
  `
  Usage
    $ newspaper <command>

  Commands
    connect nyt    Connect your NYT account (save API key)
    read           Read today's top stories

  Options
    --section, -s  NYT section to read (default: home)

  Examples
    $ newspaper connect nyt
    $ newspaper read
    $ newspaper read --section world
`,
  {
    importMeta: import.meta,
    flags: {
      section: {
        type: "string",
        shortFlag: "s",
        default: "home",
      },
    },
  }
);

const [command, subcommand] = cli.input;

if (command === "connect" && subcommand === "nyt") {
  render(<Connect />);
} else if (command === "read") {
  render(<Read section={cli.flags.section} />);
} else {
  render(
    <Box flexDirection="column" paddingX={1}>
      <Text bold>newspaper</Text>
      <Text dimColor>A newspaper-style news reader for your terminal</Text>
      <Text />
      <Text>Commands:</Text>
      <Text>  newspaper connect nyt    Connect your NYT account</Text>
      <Text>  newspaper read            Read today's top stories</Text>
      <Text>  newspaper read -s world   Read a specific section</Text>
    </Box>
  );
}
