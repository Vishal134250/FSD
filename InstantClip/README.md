# instantClip MERN Starter

## Setup
1. Install Node.js 20+ and MongoDB.
2. Copy `server/.env.example` to `server/.env`; set `MONGODB_URI` and a long random `JWT_SECRET`.
3. Run backend: `cd server && npm install && npm run dev`
4. Run frontend in another terminal: `cd client && npm install && npm run dev`
5. Open http://localhost:5173.

Guest access is text-only (30-minute expiry). Registered users can share text and supported files. Admin APIs require promoting a trusted account's `role` to `admin` directly in MongoDB. Never create a public admin signup route.

This is a development MVP. Before public deployment, add private cloud object storage, malware scanning, email password reset, stronger share-access controls, monitoring, backups, and a privacy/retention policy.
