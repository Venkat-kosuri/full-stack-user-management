Frontend – User Management UI
=============================

Stack
-----
- Next.js 14 (React + TypeScript)
- Tailwind CSS for layout and design tokens
- Axios as the HTTP client

Environment
-----------
- `NEXT_PUBLIC_API_BASE_URL` (defaults to `http://localhost:5000`). Set this to the backend URL when deploying to other environments.

Installation & Scripts
----------------------
```
npm install
npm run dev      # Starts the Next.js dev server on http://localhost:3000
npm run build    # Generates the production bundle
npm start        # Serves the production build
```

Features
--------
- Responsive layout with form + table split view on desktop and stacked layout on smaller screens.
- Create, read, update, and delete records using the shared backend API.
- Inline validation mirroring backend rules (non-empty names, non-negative age).
- Automatic refresh after each mutation plus manual “Refresh” button.

Manual Verification
-------------------
1. Start the backend API (see `../backend/README.md`) and ensure it responds on the configured base URL.
2. Run `npm run dev` and open `http://localhost:3000`.
3. Create a new user via the form. Record should appear in the table immediately.
4. Click `Edit`, modify the fields, and submit; table updates with new values.
5. Click `Delete`, confirm the prompt, and ensure the row disappears.
6. (Optional) Use the `Refresh` button after performing CRUD operations from an external client to confirm synchronization.

Troubleshooting
---------------
- If API calls fail, confirm `NEXT_PUBLIC_API_BASE_URL` matches the backend origin and that CORS is enabled.
- The UI hides the form submit button when validation fails; check input placeholders to meet required format.


