const BASE_URL = 'http://localhost:8080';

function getToken() {
  const stored = localStorage.getItem('auth');
  return stored ? JSON.parse(stored).token : null;
}

function authHeaders() {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

function authFormHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function explainQuestion({ question, country = 'Ghana', sessionId }) {
  const body = { question, country };
  if (sessionId) body.sessionId = sessionId;

  const response = await fetch(`${BASE_URL}/api/explain`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(body),
  });

  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export async function getAllSessions() {
  const response = await fetch(`${BASE_URL}/api/chats`, { headers: authHeaders() });
  if (!response.ok) throw new Error('Failed to fetch sessions');
  return response.json();
}

export async function getSessionMessages(sessionId) {
  const response = await fetch(`${BASE_URL}/api/chats/${sessionId}`, { headers: authHeaders() });
  if (!response.ok) throw new Error('Failed to fetch session messages');
  return response.json();
}

export async function analyzeBill(file) {
  const formData = new FormData();
  formData.append('bill', file);

  const response = await fetch(`${BASE_URL}/api/analyze-bill`, {
    method: 'POST',
    headers: authFormHeaders(),
    body: formData,
  });

  if (!response.ok) throw new Error(`Bill analysis failed: ${response.status}`);
  const data = await response.json();
  return data.analysis;
}

export async function transcribeAudio(audioBlob) {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'audio.webm');

  const response = await fetch(`${BASE_URL}/api/transcribe`, {
    method: 'POST',
    headers: authFormHeaders(),
    body: formData,
  });

  if (!response.ok) throw new Error(`Transcribe failed: ${response.status}`);
  const data = await response.json();
  return data.text;
}

export async function speakText(text) {
  const response = await fetch(`${BASE_URL}/api/speak`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ text }),
  });

  if (!response.ok) throw new Error(`Speak failed: ${response.status}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}
