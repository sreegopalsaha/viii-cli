export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface Config {
  base_url?: string;
}

export interface CLIRequest {
  method: HttpMethod;
  url: string;
  body?: string;
  headers: Record<string, string>;
}

export interface ParseResult {
  command?: string;
  request?: CLIRequest;
  error?: string;
  showHelp?: boolean;
  showVersion?: boolean;
  saveUrl?: string;
}
