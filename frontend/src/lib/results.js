// Internal view types. These are not assumed backend response types.
export const ResultType = Object.freeze({
  GENERAL_CHAT: 'GENERAL_CHAT', WEBSITE_GENERATION: 'WEBSITE_GENERATION',
  DOCUMENT_ANALYSIS: 'DOCUMENT_ANALYSIS', RAG_SEARCH: 'RAG_SEARCH',
  CODE_EXECUTION: 'CODE_EXECUTION', TOOL_EXECUTION: 'TOOL_EXECUTION',
});
export function chatResult(content) { return { type: ResultType.GENERAL_CHAT, content }; }
