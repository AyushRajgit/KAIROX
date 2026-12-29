// The current controller exposes no upload, retrieval, website, or event contracts.
// Connect documented backend adapters here when those contracts are available.
export const integrations = {
  documentUpload: null,
  documentList: null,
  knowledgeCollections: null,
  knowledgeSearch: null,
  websiteGeneration: null,
  codeExecution: null,
  activityEvents: null,
};
// Map real responses into the frontend result model in lib/results.js.
export function mapExtendedResult() { return null; }
