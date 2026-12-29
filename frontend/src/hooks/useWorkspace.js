import { useCallback, useEffect, useRef, useState } from 'react';
import { loadConversations, loadMessages, sendChat } from '../services/agent';
import { apiError } from '../services/api';
import { integrations, mapExtendedResult } from '../services/extensions';
import { readLocal, writeLocal } from '../lib/storage';
import { chatResult, ResultType } from '../lib/results';

export function useWorkspace() {
  const [email, setEmail] = useState(() => readLocal('email', ''));
  const [history, setHistory] = useState([]);
  const [historyState, setHistoryState] = useState('idle');
  const [historyError, setHistoryError] = useState('');
  const [id, setId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [activity, setActivity] = useState({ status: 'Idle', events: [] });
  const [connection, setConnection] = useState('unchecked');
  const [busy, setBusy] = useState(false);
  const [projects, setProjects] = useState(() => readLocal('projects', []));
  const [assignments, setAssignments] = useState(() => readLocal('assignments', {}));
  const [toast, setToast] = useState('');
  const selection = useRef(0);
  const sending = useRef(false);
  const timer = useRef(null);
  const notify = useCallback(message => {
    setToast(message); clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 3500);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const refreshHistory = useCallback(async signal => {
    if (!email) { setHistory([]); setHistoryState('idle'); return; }
    setHistoryState('loading'); setHistoryError('');
    try {
      const items = await loadConversations(email, signal);
      if (signal?.aborted) return;
      setHistory(items); setHistoryState('ready'); setConnection('connected');
    } catch (error) {
      if (signal?.aborted) return;
      setHistory([]); setHistoryState('error'); setHistoryError(apiError(error));
      setConnection(error.response ? 'connected' : 'unreachable');
    }
  }, [email]);
  useEffect(() => {
    const controller = new AbortController();
    refreshHistory(controller.signal);
    return () => controller.abort();
  }, [refreshHistory]);

  function reset() {
    if (sending.current) return;
    selection.current++; setId(null); setMessages([]); setLoading(false);
    setDraft(''); setAttachments([]); setActivity({ status: 'Idle', events: [] });
  }
  function saveEmail(value) {
    if (sending.current) { notify('Wait for the current request to finish.'); return false; }
    const normalized = value.trim().toLowerCase();
    if (normalized !== email) {
      reset(); setEmail(normalized); writeLocal('email', normalized);
      setConnection('unchecked');
    }
    notify('Workspace profile saved'); return true;
  }
  async function selectConversation(conversationId) {
    if (sending.current) return;
    const token = ++selection.current;
    setId(conversationId); setMessages([]); setLoading(true); setDraft('');
    setAttachments([]); setActivity({ status: 'Idle', events: [] });
    try {
      const items = await loadMessages(conversationId);
      if (selection.current !== token) return;
      setMessages(items.map(m => m.role === 'assistant' ? { ...m, result: chatResult(m.content) } : m));
      setConnection('connected');
    } catch (error) {
      if (selection.current !== token) return;
      setId(null); notify(apiError(error));
      setConnection(error.response ? 'connected' : 'unreachable');
    } finally { if (selection.current === token) setLoading(false); }
  }
  async function sendRequest(text, type = ResultType.GENERAL_CHAT) {
    if (!text.trim() || !email || sending.current || loading) return null;
    sending.current = true; setBusy(true);
    const events = [];
    const previous = messages;
    setMessages([...previous, { role: 'user', content: text }]);
    setActivity({ status: 'Processing', request: text, events: [] });
    let unsubscribe;
    try {
      unsubscribe = integrations.activityEvents?.(event => {
        if (!sending.current) return;
        events.push(event);
        setActivity({ status: event.status, request: text, events: [...events] });
      });
      const response = await sendChat({ id, email, message: text });
      setId(response.id); setConnection('connected');
      const result = mapExtendedResult(response.raw) || (type === ResultType.CODE_EXECUTION
        ? { type, content: response.content } : chatResult(response.content));
      setMessages([...previous, { role: 'user', content: text }, { role: 'assistant', content: response.content, result }]);
      setActivity({ status: 'Completed', request: text, result: response.content, events });
      refreshHistory();
      return response;
    } catch (error) {
      const detail = apiError(error);
      setMessages(previous); setActivity({ status: 'Failed', request: text, error: detail, events });
      setConnection(error.response ? 'connected' : 'unreachable'); notify(detail);
      return null;
    } finally { unsubscribe?.(); sending.current = false; setBusy(false); }
  }
  async function sendDraft() {
    if (attachments.length && !integrations.documentUpload) {
      notify('Document upload is not connected. Remove local attachments to send.'); return false;
    }
    if (attachments.length) {
      notify('Attachment sending requires a documented chat attachment contract.'); return false;
    }
    const text = draft.trim();
    if (!text) return false;
    setDraft('');
    const response = await sendRequest(text);
    if (!response) setDraft(text);
    return !!response;
  }
  function addProject(name) {
    const project = { id: crypto.randomUUID(), name: name.trim() };
    if (!project.name) return;
    const next = [...projects, project]; setProjects(next); writeLocal('projects', next);
    notify('Local project created');
  }
  function assignProject(conversationId, projectId) {
    if (conversationId == null) return;
    const next = { ...assignments, [conversationId]: projectId || null };
    setAssignments(next); writeLocal('assignments', next); notify('Conversation organization saved');
  }
  function stageFiles(files) {
    const entries = Array.from(files).map(file => ({ key: crypto.randomUUID(), file }));
    setDocuments(current => [...current, ...entries]);
    notify(`${entries.length} file(s) staged locally.`);
  }
  async function uploadDocument(key) {
    const entry = documents.find(document => document.key === key);
    if (!entry || !integrations.documentUpload || entry.uploading) return;
    setDocuments(current => current.map(document => document.key === key ? { ...document, uploading: true } : document));
    try {
      // The adapter returns normalized document metadata from the actual backend.
      const metadata = await integrations.documentUpload(entry.file);
      setDocuments(current => current.map(document => document.key === key
        ? { ...document, uploading: false, remote: metadata } : document));
      notify('Document upload received by the backend');
    } catch (error) {
      setDocuments(current => current.map(document => document.key === key ? { ...document, uploading: false } : document));
      notify(apiError(error));
    }
  }
  return { email, saveEmail, history, historyState, historyError, refreshHistory, id, messages,
    loading, draft, setDraft, attachments, setAttachments, documents, setDocuments, stageFiles, uploadDocument,
    activity, connection, busy, reset, selectConversation, sendRequest, sendDraft,
    projects, assignments, addProject, assignProject, notify, toast };
}
