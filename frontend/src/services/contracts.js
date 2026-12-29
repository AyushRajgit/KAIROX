// Routes and mappings from the existing Spring AgentController.
export const routes = {
  chat: '/Kairox/chatAPI/chat',
  conversations: email => `/Kairox/chatAPI/Conversations/${encodeURIComponent(email)}`,
  messages: id => `/Kairox/chatAPI/Conversations/message/${encodeURIComponent(id)}`,
};
export function mapChat(data) {
  if (data?.id == null || typeof data.llm_response !== 'string') throw new Error('Unexpected chat response.');
  return { id: data.id, content: data.llm_response, raw: data };
}
export function mapMessages(data) {
  if (!Array.isArray(data)) throw new Error('Unexpected message list.');
  return data.filter(m => ['USER', 'ASSISTANT'].includes(m.role))
    .map(m => ({ role: m.role.toLowerCase(), content: m.content || '' }));
}
export function mapConversations(data) {
  if (!Array.isArray(data)) throw new Error('Unexpected conversation list.');
  return data.map(c => ({ id: c.id, title: c.chatMessages?.find(m => m.role === 'USER')?.content || `Conversation ${c.id}` }));
}
