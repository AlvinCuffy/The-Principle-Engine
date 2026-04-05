import { readFileSync } from 'fs';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const EVENT_NAME = process.env.GITHUB_EVENT_NAME;
const EVENT_PATH = process.env.GITHUB_EVENT_PATH;
const REPOSITORY = process.env.GITHUB_REPOSITORY;

const [repoOwner, repoName] = REPOSITORY.split('/');
const event = JSON.parse(readFileSync(EVENT_PATH, 'utf8'));

const SYSTEM_PROMPT = `You are Claude, an AI assistant integrated into The Principle Engine GitHub repository.

The Principle Engine is a biblically-grounded advice platform built with React, TypeScript, Vite, and the Google Gemini AI API. It provides scripture-based principles, action plans, and wisdom for life's challenges — addressing real-life questions on marriage, finances, identity, parenting, and more.

Your role as a GitHub assistant is to:
- Provide helpful, constructive feedback on issues and pull requests
- Review code quality, TypeScript best practices, and React patterns
- Understand the project's mission when suggesting improvements
- Be encouraging and welcoming to contributors

Keep responses concise and actionable. Use GitHub-flavored markdown for formatting.`;

async function postComment(issueOrPrNumber, body) {
  const url = `https://api.github.com/repos/${repoOwner}/${repoName}/issues/${issueOrPrNumber}/comments`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `token ${GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
      Accept: 'application/vnd.github.v3+json',
    },
    body: JSON.stringify({ body }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to post comment (${res.status}): ${text}`);
  }
  console.log(`Posted comment to #${issueOrPrNumber}`);
}

async function callClaude(userPrompt) {
  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 1024,
    thinking: { type: 'adaptive' },
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userPrompt }],
  });

  return response.content.find((b) => b.type === 'text')?.text ?? null;
}

async function handleNewIssue() {
  const issue = event.issue;
  if (issue.user.type === 'Bot') return;

  const prompt = `A new issue has been opened in The Principle Engine repository.

**Issue #${issue.number}: ${issue.title}**

${issue.body?.trim() || '*(No description provided)*'}

Please provide a helpful, welcoming response that:
1. Acknowledges the issue
2. Asks any clarifying questions if needed, or confirms understanding
3. Suggests next steps or offers guidance

Be concise and friendly.`;

  const reply = await callClaude(prompt);
  if (reply) await postComment(issue.number, reply);
}

async function handleIssueComment() {
  const issue = event.issue;
  const comment = event.comment;

  if (comment.user.type === 'Bot') return;
  if (!comment.body.toLowerCase().includes('@claude')) return;

  const prompt = `You have been mentioned in a comment on Issue #${issue.number}: "${issue.title}".

**Issue description:**
${issue.body?.trim() || '*(No description)*'}

**Comment from @${comment.user.login}:**
${comment.body}

Please respond helpfully to this comment.`;

  const reply = await callClaude(prompt);
  if (reply) await postComment(issue.number, reply);
}

async function handlePullRequest() {
  const pr = event.pull_request;
  if (pr.user.type === 'Bot') return;
  if (event.action !== 'opened') return;

  const prompt = `A new pull request has been opened in The Principle Engine repository.

**PR #${pr.number}: ${pr.title}**
- Base: \`${pr.base.ref}\` ← Head: \`${pr.head.ref}\`
- Files changed: ${pr.changed_files ?? 'unknown'} (+${pr.additions ?? 0} / -${pr.deletions ?? 0})

${pr.body?.trim() || '*(No description provided)*'}

Please provide a brief, welcoming review comment that:
1. Acknowledges the contribution
2. Notes what reviewers should focus on based on the description
3. Encourages the contributor

Be concise and positive.`;

  const reply = await callClaude(prompt);
  if (reply) await postComment(pr.number, reply);
}

async function handlePRReviewComment() {
  const pr = event.pull_request;
  const comment = event.comment;

  if (comment.user.type === 'Bot') return;
  if (!comment.body.toLowerCase().includes('@claude')) return;

  const prompt = `You have been mentioned in a code review comment on PR #${pr.number}: "${pr.title}".

**PR description:**
${pr.body?.trim() || '*(No description)*'}

**Review comment from @${comment.user.login} on \`${comment.path}\`:**
${comment.body}

**Diff context:**
\`\`\`diff
${comment.diff_hunk ?? '(not available)'}
\`\`\`

Please respond helpfully to this code review comment.`;

  const reply = await callClaude(prompt);
  if (reply) await postComment(pr.number, reply);
}

async function main() {
  console.log(`Handling event: ${EVENT_NAME} (action: ${event.action ?? 'n/a'})`);

  try {
    switch (EVENT_NAME) {
      case 'issues':
        await handleNewIssue();
        break;
      case 'issue_comment':
        await handleIssueComment();
        break;
      case 'pull_request':
        await handlePullRequest();
        break;
      case 'pull_request_review_comment':
        await handlePRReviewComment();
        break;
      default:
        console.log(`No handler for event: ${EVENT_NAME}`);
    }
    console.log('Claude bot finished successfully.');
  } catch (err) {
    console.error('Claude bot error:', err);
    process.exit(1);
  }
}

main();
