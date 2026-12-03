# BlogCraft CMS
Full-stack blog CMS built with React + Vite, Express, Node.js and MongoDB.

## Run it
1. Install Node.js 18+ and make sure MongoDB is running (local MongoDB or Atlas).
2. Backend terminal:
   - `cd server`
   - `npm install`
   - copy `.env.example` to `.env` and set `MONGODB_URI`
   - `npm run dev`
3. Frontend terminal:
   - `cd client`
   - `npm install`
   - copy `.env.example` to `.env`
   - `npm run dev`
4. Open http://localhost:5173 and choose Admin.

Features: create/edit/delete posts, draft/publish, public blog display, and a drag-and-drop page builder with editable heading, paragraph, image and button blocks.

This is an internship starter project. Authentication and production-grade media uploads are not included. Add authentication before exposing the admin interface publicly. Use HTTPS in production.
