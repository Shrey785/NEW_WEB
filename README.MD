Just making this to learn how it web application works
## Request Workflow — Journey of a Request

  Incoming request
         │
         ▼
  ┌──────────────┐
  │    app.js    │ ──► receives the request
  └──────────────┘
         │
         ▼
  ┌──────────────┐
  │    routes    │ ──► checks the address (URL path) and method (GET, POST, etc.)
  └──────────────┘
         │
         ▼
  ┌──────────────┐
  │  controller  │ ──► does the task (fetching, saving, deleting, etc.) asked in the request
  └──────────────┘
         │
         ▼
  Response sent to client/user