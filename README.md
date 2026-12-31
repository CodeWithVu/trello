<h1 align="center">Trello Clone Web (React & Vite)</h1>

<p align="center">
  A highly interactive and modern task management interface inspired by Trello. Features smooth drag-and-drop operations, real-time updates, and a responsive UI.
</p>

## 🌟 Key Features

- **Advanced Drag & Drop:** Seamlessly move cards across columns using `@dnd-kit` with finely tuned sensors and collision detection.
- **Real-time Collaboration:** Live interface updates using Socket.io-client to sync boards instantly across multiple users.
- **Global State Management:** Managed via Redux Toolkit and persisted via `redux-persist` for lightning-fast reloading.
- **Modern UI & Dark Mode:** Built with Tailwind CSS v4 and Headless UI for accessible, mobile-first design.
- **Rich Text Editing:** Markdown support inside cards for detailed task descriptions using `@uiw/react-md-editor`.
- **Form Handling:** Robust and performant form validations using `react-hook-form`.

## 🛠️ Built With

* **Core:** React 19 + Vite
* **Styling:** Tailwind CSS + Headless UI + React Icons
* **State:** Redux Toolkit + React Redux
* **Drag and Drop:** `dnd-kit/core` & `sortable`
* **Network & Real-time:** Axios, Socket.io-client
* **Utilities:** Lodash, Moment.js, React Toastify

## 📂 Project Architecture

```text
src/
├── apis/            # Axios interceptors and direct API calls
├── components/      # Reusable UI details (Modal, Loading, AppBar, etc.)
├── customHook/      # Custom React Hooks (e.g., useDebounce)
├── customLib/       # DND-kit sensor implementations
├── pages/           # Route-level components (Auth, Boards, Settings)
├── redux/           # RTK Slices (activeBoard, user, notifications)
├── socketClient.js  # Socket.IO connection handling
└── utils/           # Formatters, sorting algorithms, validators
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v20+)
- Access to the deployed backend, or a local `trello-api` instance

### Installation & Setup

1. Navigate to the project directory:
   ```bash
   cd trello-web
   ```
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```
3. Copy `.env.example` to `.env.local` and configure your backend there:
   ```env
   BACKEND_PROXY_TARGET=http://localhost:8017
   ```
   Replace the value in `.env.local` with your deployed backend URL when needed,
   without a trailing slash. Environment files are ignored by Git; only the
   placeholder `.env.example` is committed. If unset, the dev server uses the
   local backend at port `8017`.
   Restart Vite after changing the target.
   The frontend keeps `API_ROOT = '/api'`; the dev proxy strips `/api` before
   forwarding requests and rewrites cookie domain/path for localhost.
4. Start the development server:
   ```bash
   npm run dev
   ```

   Open the app at `http://localhost:5173` to test cookie-based login locally.
   Vite uses port `5173` with `strictPort` so the origin stays consistent.
   The deployed backend validates the `Origin` header and must include
   `http://localhost:5173` in its production allowlist. Deploy the backend
   allowlist update before testing local requests against the online API.
   The dev proxy does not change that application-level policy.

   For Vercel deployment, set `BACKEND_PROXY_TARGET` in the project's Environment
   Variables for each deployment environment, then redeploy. The routes in
   `vercel.json` expand this server-side variable for both `/api` and `/socket.io`.
   See [Vercel route environment variables](https://vercel.com/docs/project-configuration/vercel-json#using-environment-variables-in-routes).
   Both API and Socket.IO use the frontend origin in the browser. Do not prefix
   the backend target with `VITE_`, since those variables are exposed to clients.

## 🎯 Technical Highlights for Employers
- **Optimistic UI Updates:** Implemented optimistic rendering to update the Redux store instantly when a card moves, reverting only if the API call fails.
- **Modular Custom Hooks:** Separated concerns by extracting complex drag logic, board initialization, and socket connection events into hook-driven layouts.
- **Responsive Layout:** Features a scrollable canvas that works smoothly on both desktop and touch interfaces.
