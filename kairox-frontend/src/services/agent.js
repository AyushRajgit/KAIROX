import { api } from './api';
import { routes, mapChat, mapMessages, mapConversations } from './contracts';
export async function sendChat({ id, email, message }) {
  const { data } = await api.post(routes.chat, { id: id ?? null, email, message });
  return mapChat(data);
}
export async function loadConversations(email, signal) {
  const { data } = await api.get(routes.conversations(email), { signal });
  return mapConversations(data);
}
export async function loadMessages(id, signal) {
  const { data } = await api.get(routes.messages(id), { signal });
  return mapMessages(data);
}
