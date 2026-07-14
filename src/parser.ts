import { ParseResult, HttpMethod } from './types.js';
import { isHttpMethod, inferContentType } from './utils.js';

export function parseArgs(args: string[]): ParseResult {
  if (args.length === 0) {
    return { showHelp: true };
  }

  // Check for help/version flags anywhere in the arguments
  if (args.some(arg => arg === '--help' || arg === '-h' || arg === 'help')) {
    return { showHelp: true };
  }

  if (args.some(arg => arg === '--version' || arg === '-v' || arg === 'version')) {
    return { showVersion: true };
  }

  const [command, ...rest] = args;

  if (command === 'url') {
    if (rest.length === 0) {
      return { command: 'get-url' };
    }
    return { saveUrl: rest[0] };
  }

  if (isHttpMethod(command)) {
    if (rest.length === 0) {
      return { error: `Missing destination for ${command.toUpperCase()} request.` };
    }

    const method = command.toUpperCase() as HttpMethod;
    const url = rest[0];
    let body: string | undefined;
    const headers: Record<string, string> = {};

    let startIndex = 1;
    
    // Check if the next argument is a body (doesn't contain '=')
    if (rest.length > 1 && !rest[1].includes('=')) {
      body = rest[1];
      startIndex = 2;
    }

    // Parse headers
    for (let i = startIndex; i < rest.length; i++) {
      const arg = rest[i];
      if (arg.includes('=')) {
        const [key, ...valueParts] = arg.split('=');
        headers[key] = valueParts.join('=');
      }
    }

    // Set Content-Type if body exists
    if (body) {
      if (!headers['Content-Type']) {
        headers['Content-Type'] = inferContentType(body);
      }
    }

    return {
      request: {
        method,
        url,
        body,
        headers
      }
    };
  }

  // If it's not a command or method, check if it's a URL (shortcut for GET)
  if (urlLooksLikeUrl(command)) {
     return parseArgs(['get', ...args]);
  }

  return { error: `Unknown command or HTTP method: ${command}` };
}

function urlLooksLikeUrl(str: string): boolean {
  return str.startsWith('/') || str.startsWith('http://') || str.startsWith('https://') || str.includes('.');
}
