import { type APIResponse } from '@playwright/test';

export async function parseJson<T>(response: APIResponse): Promise<T> {
  return (await response.json()) as T;
}