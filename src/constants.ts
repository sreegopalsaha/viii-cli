import path from 'path';
import os from 'os';

export const PROJECT_NAME = 'VIII';
export const CLI_NAME = 'viii';
export const VERSION = '1.0.0';

export const CONFIG_DIR = path.join(os.homedir(), '.config', CLI_NAME);
export const CONFIG_FILE = 'config.json';
export const CONFIG_PATH = path.join(CONFIG_DIR, CONFIG_FILE);
