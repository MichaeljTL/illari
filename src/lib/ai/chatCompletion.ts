import { callAIEndpoint } from './aiClient';

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
const RETRYABLE_STATUS_CODES = new Set([429, 502, 503, 504]);
const MAX_STREAM_RETRIES = 3;

function getApiKey() {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('La clave temporal de Gemini no está configurada.');
  }
  return apiKey;
}

function getGeminiModel(model: string) {
  return model.startsWith('gemini/') ? model.slice('gemini/'.length) : model;
}

function getHeaders() {
  return { Authorization: `Bearer ${getApiKey()}` };
}

function getPayload(model: string, messages: object[], stream: boolean, parameters: object) {
  return {
    model: getGeminiModel(model),
    messages,
    stream,
    ...parameters,
  };
}

export async function getChatCompletion(
  provider: string,
  model: string,
  messages: object[],
  parameters: object = {}
) {
  if (provider !== 'GEMINI') throw new Error('Proveedor de IA no compatible.');

  return callAIEndpoint(
    GEMINI_ENDPOINT,
    getPayload(model, messages, false, parameters),
    0,
    getHeaders()
  );
}

export async function getStreamingChatCompletion(
  provider: string,
  model: string,
  messages: object[],
  onChunk: (chunk: any) => void,
  onComplete: () => void,
  onError: (error: Error) => void,
  parameters: object = {}
) {
  let completed = false;

  const completeOnce = () => {
    if (completed) return;
    completed = true;
    onComplete();
  };

  try {
    if (provider !== 'GEMINI') throw new Error('Proveedor de IA no compatible.');

    let response: Response | undefined;

    for (let attempt = 0; attempt <= MAX_STREAM_RETRIES; attempt += 1) {
      response = await fetch(GEMINI_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getHeaders(),
        },
        body: JSON.stringify(getPayload(model, messages, true, parameters)),
      });

      if (response.ok || !RETRYABLE_STATUS_CODES.has(response.status)) break;

      if (attempt < MAX_STREAM_RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, 1_000 * 2 ** attempt));
      }
    }

    if (!response) throw new Error('No se pudo iniciar la conexión con Gemini.');

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      const message = data?.error?.message || data?.error || `HTTP error: ${response.status}`;
      throw new Error(message);
    }

    const reader = response.body?.getReader();
    if (!reader) throw new Error('Response body is not readable');

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;

        const payload = line.slice(6).trim();
        if (payload === '[DONE]') {
          completeOnce();
          continue;
        }

        try {
          const data = JSON.parse(payload);

          // Supports Gemini's OpenAI-compatible stream and the previous local proxy format.
          if (data.type === 'chunk' && data.chunk) onChunk(data.chunk);
          else if (data.choices) onChunk(data);
          else if (data.type === 'done') completeOnce();
          else if (data.type === 'error') throw new Error(data.error);
        } catch (error) {
          if (error instanceof SyntaxError) continue;
          throw error;
        }
      }
    }

    completeOnce();
  } catch (error) {
    console.error('Streaming error:', error);
    onError(error instanceof Error ? error : new Error('Streaming error'));
  }
}
