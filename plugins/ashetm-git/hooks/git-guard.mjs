// PreToolUse hook: reads the tool call as JSON on stdin, exits 2 to block it (stderr goes back to Claude)
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Message files: git commit -F, gh --body-file / -F / --notes-file, glab --file
const messageFile = /(?:--body-file|--notes-file|--file|\s-F)(?:=|\s+)(?:"([^"]+)"|'([^']+)'|(\S+))/g;

function readMessageFiles(command, cwd) {
  let text = '';
  for (const [, double, single, bare] of command.matchAll(messageFile)) {
    try {
      text += '\n' + readFileSync(resolve(cwd, double ?? single ?? bare), 'utf8');
    } catch {
      // missing or unreadable file: the command itself will fail
    }
  }
  return text;
}

export function check(command, cwd = process.cwd()) {
  const attribution = /Co-Authored-By:[^\n]*(Claude|anthropic)|Generated with \[?Claude/i;
  const publishing =
    /\bgit\b[^\n]*\bcommit\b|\bgh\s+(pr|release|issue)\b|\bglab\s+(mr|release|issue)\b|\b(bb|bitbottle)\s+(pr|issue)\b|api\.bitbucket\.org/;
  if (publishing.test(command) && attribution.test(command + readMessageFiles(command, cwd))) {
    return 'Keep the message clean: remove the Co-Authored-By: Claude / Generated with Claude Code line from the commit, issue, PR or release.';
  }

  const push = /\bgit\b[^\n]*\bpush\b/;
  const force = /--force\b|--force-with-lease|--force-if-includes|\s-f\b|\s\+[^\s]+/;
  if (push.test(command) && force.test(command) && /\b(main|master)\b/.test(command)) {
    return 'Force-pushing main or master is blocked. If the user really wants it, they run the command themselves.';
  }

  return null;
}

// Run as the hook, not when imported by the test
if (process.argv[1]?.endsWith('git-guard.mjs')) {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  const reason = check(input.tool_input?.command ?? '', input.cwd);

  if (reason) {
    console.error(reason);
    process.exit(2);
  }
}
