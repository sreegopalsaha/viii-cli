#!/usr/bin/env node

import { ConfigManager } from './config.js';
import { parseArgs } from './parser.js';
import { resolveUrl } from './utils.js';
import { HttpEngine } from './http.js';
import { CLI_NAME, VERSION, PROJECT_NAME } from './constants.js';

function showHelp() {
  const bold = '\x1b[1m';
  const reset = '\x1b[0m';
  const cyan = '\x1b[36m';

  console.log(`
${bold}${PROJECT_NAME} - v${VERSION}${reset}
${cyan}A tiny, production-ready CLI HTTP client.${reset}

${bold}Usage:${reset}
  ${CLI_NAME} url <url>           Set persistent base URL
  ${CLI_NAME} url                 Show current base URL
  ${CLI_NAME} get <dest>          Perform GET request
  ${CLI_NAME} post <dest> <body>  Perform POST request
  ${CLI_NAME} put <dest> <body>   Perform PUT request
  ${CLI_NAME} patch <dest> <body> Perform PATCH request
  ${CLI_NAME} delete <dest>       Perform DELETE request

${bold}Options:${reset}
  <dest> can be a path (starting with /) or a full URL.
  <body> can be a JSON string or plain text.
  Headers can be added as Key=Value arguments after the body.

${bold}Examples:${reset}
  ${CLI_NAME} url https://api.example.com
  ${CLI_NAME} get /users
  ${CLI_NAME} post /users '{"name":"John"}' Authorization="Bearer token"
  ${CLI_NAME} get https://google.com
`);
}

function showVersion() {
  console.log(`${CLI_NAME} v${VERSION}`);
}

async function main() {
  const config = new ConfigManager();
  const http = new HttpEngine();
  const args = process.argv.slice(2);
  const result = parseArgs(args);

  if (result.showHelp) {
    showHelp();
    return;
  }

  if (result.showVersion) {
    showVersion();
    return;
  }

  if (result.error) {
    console.error(`\x1b[31mError:\x1b[0m ${result.error}`);
    process.exit(1);
  }

  if (result.command === 'get-url') {
    const baseUrl = config.getBaseUrl();
    if (baseUrl) {
      console.log(baseUrl);
    } else {
      console.log('No base URL set.');
    }
    return;
  }

  if (result.saveUrl) {
    config.setBaseUrl(result.saveUrl);
    console.log(`Base URL set to: \x1b[32m${result.saveUrl}\x1b[0m`);
    return;
  }

  if (result.request) {
    try {
      const fullUrl = resolveUrl(result.request.url, config.getBaseUrl());
      const request = { ...result.request, url: fullUrl };

      // Log request details
      console.log(`\x1b[34m→ ${request.method} ${request.url}\x1b[0m`);
      for (const [key, value] of Object.entries(request.headers)) {
        console.log(`\x1b[90m> ${key}: ${value}\x1b[0m`);
      }
      console.log('');

      await http.execute(request);
      
    } catch (error: any) {
      console.error(`\x1b[31mError:\x1b[0m ${error.message}`);
      process.exit(1);
    }
  }
}

main().catch((error) => {
  console.error('\x1b[31mAn unexpected error occurred:\x1b[0m');
  console.error(error);
  process.exit(1);
});
