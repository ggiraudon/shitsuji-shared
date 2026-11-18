import { describe, expect, it } from 'vitest';
import {
  approvalDecisionBody,
  confirmSoulBody,
  LIVE_EVENT_TYPES,
  postMessageBody,
  type LiveEvent,
} from '../src/index.js';

describe('request bodies', () => {
  it('accepts a valid message and refuses an empty one', () => {
    expect(postMessageBody.safeParse({ content: 'hello' }).success).toBe(true);
    expect(postMessageBody.safeParse({ content: '' }).success).toBe(false);
  });

  it('accepts only approve or decline', () => {
    expect(approvalDecisionBody.safeParse({ decision: 'approve' }).success).toBe(true);
    expect(approvalDecisionBody.safeParse({ decision: 'maybe' }).success).toBe(false);
  });

  it('needs a SHA-256 hash to confirm the SOUL', () => {
    expect(confirmSoulBody.safeParse({ hash: 'a'.repeat(64) }).success).toBe(true);
    expect(confirmSoulBody.safeParse({ hash: 'abc' }).success).toBe(false);
  });
});

describe('live events', () => {
  it('lists every event type exactly once', () => {
    const types: Record<LiveEvent['type'], true> = {
      'turn.status': true,
      'turn.text_delta': true,
      'turn.steered': true,
      'tool.started': true,
      'tool.finished': true,
      'approval.requested': true,
      'approval.resolved': true,
    };
    expect([...LIVE_EVENT_TYPES].sort()).toEqual(Object.keys(types).sort());
  });
});
