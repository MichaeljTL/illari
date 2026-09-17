const RETRYABLE_STATUS_CODES = [429, 503, 502, 504];
const MAX_RETRIES = 3;
const BASE_DELAY_MS = 1000;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callAIEndpoint(
  endpoint: string,
  payload: object,
  attempt = 0,
  headers: Record<string, string> = {}
): Promise<any> {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok || data.error) {
      const statusCode = data.statusCode || response.status;

      // Retry on transient errors (503, 429, 502, 504)
      if (RETRYABLE_STATUS_CODES.includes(statusCode) && attempt < MAX_RETRIES) {
        const delay = BASE_DELAY_MS * Math.pow(2, attempt); // 1s, 2s, 4s
        console.warn(`Retryable error ${statusCode} — retrying in ${delay}ms (attempt ${attempt + 1}/${MAX_RETRIES})`);
        await sleep(delay);
        return callAIEndpoint(endpoint, payload, attempt + 1, headers);
      }

      console.error('API Route Error:', {
        error: data.error,
        details: data.details,
      });

      // User-friendly messages for common errors
      if (statusCode === 503) {
        throw new Error('El servicio de IA está temporalmente ocupado. Por favor, intenta de nuevo en unos segundos.');
      }
      if (statusCode === 429) {
        throw new Error('Demasiadas solicitudes. Por favor, espera un momento antes de continuar.');
      }

      throw new Error(data.error || `Request failed: ${response.status}`);
    }

    return data;
  } catch (error) {
    // If it's already a user-friendly error we threw above, re-throw as-is
    if (error instanceof Error && (
      error.message.includes('temporalmente ocupado') ||
      error.message.includes('Demasiadas solicitudes')
    )) {
      throw error;
    }
    console.error('API request error:', error);
    throw error;
  }
}
