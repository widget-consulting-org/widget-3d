import { defineItems, pad } from './helpers';

export const ai = defineItems(2, 'a', [
  ['AI Agents', 'Agents that plan, call tools and complete multi-step tasks inside your product, with a human in control.', 'Tool use, memory, approvals, audit trails'],
  ['Automation', 'Repetitive operational work turned into reliable, observable pipelines.', 'Document handling, triage, reporting, scheduled jobs'],
  ['API Integration', 'Models connected to the systems you already run, through well-defined interfaces.', 'LLM APIs, internal services, third-party platforms, MCP-style connectors'],
  ['Intelligent Applications', 'Product features where intelligence is part of the experience, not a bolt-on.', 'Search, assistants, recommendations, content tooling'],
], ([title, body, blocks], i) => ({
  kicker: `DATA NODE ${pad(i + 1)}`, title, body, fields: [{ k: 'BUILDING BLOCKS', v: blocks }],
}));
