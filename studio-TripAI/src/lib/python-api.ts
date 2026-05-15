const DEFAULT_PYTHON_API_URL = 'http://127.0.0.1:8000';

export function isPythonApiEnabled(): boolean {
  const flag = process.env.USE_PYTHON_API;
  return flag === 'true' || flag === '1';
}

export function getPythonApiUrl(): string {
  return process.env.PYTHON_API_URL ?? DEFAULT_PYTHON_API_URL;
}

export async function callPythonApi<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${getPythonApiUrl()}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });

  if (!res.ok) {
    let detail = 'Python API request failed';
    try {
      const err = (await res.json()) as { detail?: string };
      if (err.detail) detail = err.detail;
    } catch {
      /* ignore */
    }
    throw new Error(detail);
  }

  return res.json() as Promise<T>;
}
