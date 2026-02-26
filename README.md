# spotify-backend

> Minimal Node.js backend for a simple Spotify-like service (user/artist, upload music, albums).

## Quick overview
- Express app with JWT cookie auth.
- MongoDB / Mongoose for persistence.
- ImageKit used to store uploaded music files via `@imagekit/nodejs`.

## Prerequisites
- Node 16+ and npm
- A MongoDB connection string
- ImageKit account (private key)

## Environment
Create a `.env` file in the project root with at least:

- `MONGO_URI` — MongoDB connection URI
- `JWT_SECRET` — secret used to sign JWTs
- `IMAGEKIT_PRIVATE_KEY` — ImageKit private key for uploads
- `PORT` — optional (defaults to 3000)

Example (.env):

MONGO_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key

## Install & run

Install dependencies:

```
npm install
```

Run in development (nodemon):

```
npm run dev
```

Or run production:

```
npm start
```

## API summary
- Auth routes: `/api/auth`
  - `POST /register` — register user (body: `username`, `email`, `password`, optional `role`)
  - `POST /login` — login (body: `username` or `email`, `password`) — sets `token` cookie
  - `POST /logout` — clears `token` cookie
- Music routes: `/api/music`
  - `POST /upload` — upload a music file (artist only). Form field: `music` (file), body: `title`.
  - `POST /album` — create album (artist only). Body: `title`, `musics` (array of music IDs)
  - `GET /` — list musics (user role only)
  - `GET /albums` — list albums (user role only)
  - `GET /albums/:albumId` — get album by id (user role only)

Authentication is implemented via JWT stored in a cookie named `token`.

## Project structure
- `server.js` — app entry; connects DB and starts server
- `src/app.js` — Express app and route mounting
- `src/controllers` — request handlers
- `src/routes` — route definitions
- `src/models` — Mongoose models (`user`, `music`, `album`)
- `src/middlewares` — auth/validation middlewares
- `src/services` — 3rd-party integrations (ImageKit upload)

## Notes & gotchas
- Authorization: `auth.middleware` distinguishes `artist` and `user` roles; endpoints enforce these roles.
- Uploads: `multer` uses memory storage and `storage.service` expects a base64 string to send to ImageKit.
- Pagination: `getAllMusics` uses `.skip(1).limit(20)` (implementation detail).

## Next steps you might want
- Add rate limiting and CORS rules
- Add refresh tokens and token expiry handling
- Add tests and OpenAPI spec