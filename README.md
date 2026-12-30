# KAIROX

KAIROX is an AI coworker workspace with a React frontend and an existing Spring Boot backend.

## Run the frontend

```sh
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite. Start the existing Spring Boot application separately. The frontend defaults to `http://localhost:8080`. Copy `.env.example` to `.env` to change `VITE_API_BASE_URL`. Vite forwards the existing `/Kairox` routes during development.

Set the workspace email from the profile button to load and save conversations. The email and local project organization are stored in browser storage. Staged files remain in memory until the page is refreshed.

```sh
npm run build
npm run preview
```

For production, serve the contents of `dist/` and make the configured API reachable from the browser.

## Existing API

The frontend uses the routes defined by the existing `AgentController`.

| Operation | Route |
| --- | --- |
| Chat | `POST /Kairox/chatAPI/chat` |
| Conversations | `GET /Kairox/chatAPI/Conversations/{email}` |
| Messages | `GET /Kairox/chatAPI/Conversations/message/{id}` |

Request and response mappings are in `kairox-frontend`. Chat sends `id`, `email`, and `message` and reads `id` and `llm_response`. History reads the existing conversation and message DTOs.

## Workspace behavior

- The conversation is the central entry point. Markdown responses support highlighted code, copying, and opening source in an editor.
- The Monaco workspace sends an execution request only after the user explicitly confirms. It uses the existing chat endpoint and displays the returned text. Supported languages depend on the backend.
- Website drafts can be requested and refined through chat when the model returns a complete HTML code block. Source is editable. Live preview is unavailable until a preview integration is supplied.
- Projects are local conversation groupings. They do not create backend projects.
- Document selection stages files locally. The current controller has no document upload, indexing, or retrieval contract.
- Activity shows request status. It never infers tool invocations from generated text.

## Extension points

`kairox-frontend` contains optional adapters for document upload and listing, knowledge collections and search, and activity events. They are intentionally unconfigured. Implement them against documented backend contracts and return normalized frontend data.

The document upload adapter returns metadata with an optional `status`. Document lists return items with `id`, `name`, and optional `status`. Collections use `id`, `name`, and optional `status`. Knowledge search returns `content` and optional `sources` with `title`, `kind`, `page`, and `excerpt`. Activity callbacks receive actual events with `toolName`, `status`, and optional `result`.

Use `mapExtendedResult` to translate documented response types into the internal view model in `kairox-frontend`. The result views cover chat, website source, document analysis, retrieval, code execution, and tool results. These internal types do not imply that the current backend exposes those response types.

Streaming, live website preview, internal knowledge, and document indexing require additional backend contracts. Email and MCP integrations remain planned. The existing backend has not been replaced or modified.
