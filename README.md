# VIII

[![npm version](https://img.shields.io/npm/v/viii.svg)](https://www.npmjs.com/package/viii)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**VIII** is a tiny, production-ready CLI HTTP client inspired by `curl` and `HTTPie`. It is designed for developers who want a simple, predictable, and clean tool for interacting with HTTP APIs without the complexity of larger tools.

---

## 🚀 Features

- **Intuitive Syntax**: Simple `viii [method] [url] [body]` command structure.
- **Persistent Context**: Save a `base_url` to avoid typing long domains repeatedly.
- **Smart Defaults**: Automatic `Content-Type` detection (JSON or Plain Text).
- **Pretty Print**: Built-in JSON formatting for readable responses.
- **Clean Output**: Displays status code, response time, and content type.
- **Strict TypeScript**: Built with reliability and maintainability in mind.

---

## 📦 Installation

Install globally via `pnpm` (recommended), `npm`, or `yarn`:

```bash
pnpm add -g viii
# or
npm install -g viii
```

---

## 🛠 Usage

### 1. Set a Base URL
Save time by setting a persistent base URL for your current project.
```bash
viii url https://api.example.com
```

### 2. Simple GET Request
If a base URL is set, paths starting with `/` will automatically use it.
```bash
viii get /users
```

### 3. POST with JSON
VIII automatically detects JSON bodies and sets `Content-Type: application/json`.
```bash
viii post /users '{"name": "John Doe"}'
```

### 4. Custom Headers
Add headers as `Key=Value` arguments at the end of your command.
```bash
viii get /profile Authorization="Bearer your-token-here" X-Custom-Header=Value
```

### 5. Full URL Support
You can always use full URLs, which bypass the saved base URL.
```bash
viii get https://jsonplaceholder.typicode.com/posts/1
```

---

## 📖 Command Reference

| Command | Description |
| :--- | :--- |
| `viii url <url>` | Sets the persistent base URL. |
| `viii url` | Displays the currently saved base URL. |
| `viii get <url>` | Performs an HTTP GET request. |
| `viii post <url> [body]` | Performs an HTTP POST request. |
| `viii put <url> [body]` | Performs an HTTP PUT request. |
| `viii patch <url> [body]` | Performs an HTTP PATCH request. |
| `viii delete <url>` | Performs an HTTP DELETE request. |
| `viii --help` | Shows usage instructions. |
| `viii --version` | Shows the current version. |

---

## 🎨 Project Philosophy

VIII is **NOT** a replacement for `curl`. It is a specialized tool for:
1. **Speed**: Minimizing keystrokes for common API tasks.
2. **Readability**: Providing a clean, formatted view of API responses.
3. **Simplicity**: No cookies, no multipart, no complex state—just HTTP.

---

## 📄 License

MIT © 2024
