# Simple React Authentication Demo

A beginner-friendly local demo built with React, React Router, Context API, Axios, Tailwind CSS, and JSON Server.

## 1. Install packages

Open this folder in VS Code and run:

```bash
npm install
```

## 2. Start JSON Server

Open the first terminal and run:

```bash
npm run server
```

The API runs at `http://localhost:3001`.

## 3. Start React

Open a second terminal and run:

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Demo login

- Email: `john@example.com`
- Password: `password123`

## Notes

- New registrations are saved to `db.json` by JSON Server.
- Only the user's ID is saved in localStorage; the app fetches the user profile after refresh.
- This is a local learning demo, not production authentication. JSON Server is not a secure backend, and passwords are stored in plain text. Do not use real passwords or deploy this as-is.
