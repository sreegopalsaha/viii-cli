import fs from 'fs';
import path from 'path';
import { Config } from './types.js';
import { CONFIG_DIR, CONFIG_PATH } from './constants.js';

export class ConfigManager {
  private config: Config = {};

  constructor() {
    this.load();
  }

  private load(): void {
    if (fs.existsSync(CONFIG_PATH)) {
      try {
        const data = fs.readFileSync(CONFIG_PATH, 'utf-8');
        this.config = JSON.parse(data);
      } catch (error) {
        console.error('Warning: Failed to parse config file. Using defaults.');
        this.config = {};
      }
    }
  }

  public save(): void {
    if (!fs.existsSync(CONFIG_DIR)) {
      fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(this.config, null, 2), 'utf-8');
  }

  public getBaseUrl(): string | undefined {
    return this.config.base_url;
  }

  public setBaseUrl(url: string): void {
    this.config.base_url = url;
    this.save();
  }
}
