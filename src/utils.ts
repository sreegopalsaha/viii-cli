import { HttpMethod } from './types.js';

export function isValidUrl(input: string): boolean {
  try {
    // If it's a full URL, URL constructor will handle it
    if (input.startsWith('http://') || input.startsWith('https://')) {
      new URL(input);
      return true;
    }
    
    // Check for common patterns like localhost:3000 or example.com
    const pattern = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}|localhost|(\d{1,3}\.){3}\d{1,3}(:\d+)?$/i;
    return pattern.test(input.split('/')[0]);
  } catch {
    return false;
  }
}

export function resolveUrl(input: string, baseUrl?: string): string {
  if (input.startsWith('/')) {
    if (!baseUrl) {
      throw new Error('Base URL not set. Use "viii url <url>" to set it.');
    }
    // Remove trailing slash from base if exists and leading slash from input is already there
    const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    return `${cleanBase}${input}`;
  }

  if (input.startsWith('http://') || input.startsWith('https://')) {
    return input;
  }

  // If it doesn't have a protocol, add https:// by default if it looks like a domain
  return `https://${input}`;
}

export function inferContentType(body: string): string {
  const trimmed = body.trim();
  if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
    try {
      JSON.parse(trimmed);
      return 'application/json';
    } catch {
      return 'text/plain';
    }
  }
  return 'text/plain';
}

export function isHttpMethod(val: string): val is HttpMethod {
  return ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(val.toUpperCase());
}
