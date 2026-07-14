import { CLIRequest } from './types.js';

export class HttpEngine {
  private static TIMEOUT_MS = 30000; // 30 seconds

  public async execute(request: CLIRequest): Promise<void> {
    const start = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), HttpEngine.TIMEOUT_MS);

    try {
      const response = await fetch(request.url, {
        method: request.method,
        headers: request.headers,
        body: request.method === 'GET' ? undefined : request.body,
        signal: controller.signal,
      });

      const duration = Date.now() - start;
      const contentType = response.headers.get('content-type') || 'text/plain';
      const text = await response.text();

      this.printResponseInfo(response.status, response.statusText, duration, contentType);
      this.printBody(text, contentType);
    } catch (error: any) {
      if (error.name === 'AbortError') {
        throw new Error(`Request timed out after ${HttpEngine.TIMEOUT_MS}ms`);
      }
      throw new Error(`Network error: ${error.message}`);
    } finally {
      clearTimeout(timeout);
    }
  }

  private printResponseInfo(status: number, statusText: string, duration: number, contentType: string): void {
    const statusColor = status >= 200 && status < 300 ? '\x1b[32m' : '\x1b[31m';
    const reset = '\x1b[0m';
    const bold = '\x1b[1m';

    console.log(`${bold}Status:${reset} ${statusColor}${status} ${statusText}${reset}`);
    console.log(`${bold}Time:${reset}   ${duration}ms`);
    console.log(`${bold}Type:${reset}   ${contentType}`);
    console.log('');
  }

  private printBody(text: string, contentType: string): void {
    if (contentType.includes('application/json')) {
      try {
        const json = JSON.parse(text);
        console.log(JSON.stringify(json, null, 2));
      } catch {
        console.log(text);
      }
    } else {
      console.log(text);
    }
  }
}
