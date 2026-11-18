/**
 * @shitsuji/shared: the contract between Shitsuji's core and its clients (the TUI, the web UI and the
 * companion app). Anything a client sends or receives belongs here, so a change that breaks a client
 * breaks its type check instead of its runtime.
 */
export * from './api.js';
