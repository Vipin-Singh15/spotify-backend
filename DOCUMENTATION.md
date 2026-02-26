# API Documentation — spotify-backend

Base URL: `http://localhost:3000` (or `http://localhost:${PORT}`)

All endpoints that require authentication expect a JWT stored in a cookie named `token`.

## Auth

POST /api/auth/register
- Body (JSON):
  - `username` (string, 3-20)
  - `email` (string, valid email)
  - `password` (string, >=6)
  - `role` (optional, `user` or `artist`, default `user`)
- Success: 201, JSON with `user` object. Cookie `token` set.

POST /api/auth/login
- Body (JSON):
  - `username` or `email`
  - `password`
- Success: 200, JSON with `user` object. Cookie `token` set.

POST /api/auth/logout
- Clears `token` cookie. Success: 200.

## Music

POST /api/music/upload
- Auth: artist only (`auth.middleware.authArtist`)
- Content type: `multipart/form-data` with file field `music` and `title` in body
- Behavior: multer stores file in memory; file buffer is converted to base64 and uploaded via ImageKit.
- Success: 201 with created `music` object (id, uri, title, artist)

POST /api/music/album
- Auth: artist only
- Body (JSON):
  - `title` (string)
  - `musics` (array of music IDs)
- Success: 201 with created `album` object

GET /api/music/
- Auth: user only (`auth.middleware.authUser`)
- Returns: list of musics (populated with artist `username` and `email`). Note: code paginates with `.skip(1).limit(20)`.

GET /api/music/albums
- Auth: user only
- Returns summary list of albums (title + artist)

GET /api/music/albums/:albumId
- Auth: user only
- Returns album with `musics` populated and `artist` populated.

## Data models (summary)

- User
  - `username`, `email`, `password` (hashed), `role` (`user` | `artist`)

- Music
  - `uri` (string, ImageKit URL), `title`, `artist` (ObjectId -> user)

- Album
  - `title`, `musics` (array of ObjectId -> music), `artist` (ObjectId -> user)

## Error & auth behavior
- Missing/invalid token -> 401
- Role mismatch -> 403 for forbidden actions
- Validation errors on register -> 400 with `errors` array (from `express-validator`)

## Example flows

Register a new artist (curl):

```
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"artist1","email":"a@example.com","password":"secret","role":"artist"}'
```

Login (curl) — note `Set-Cookie` in response:

```
curl -i -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"artist1","password":"secret"}'
```

Upload a music file (using cookie from login):

```
curl -X POST http://localhost:3000/api/music/upload \
  -H "Cookie: token=YOUR_TOKEN_COOKIE" \
  -F "music=@/path/to/file.mp3" \
  -F "title=My Song"
```

## Implementation notes
- File uploads are sent to ImageKit via `src/services/storage.service.js` using the ImageKit SDK.
- Tokens are signed with `process.env.JWT_SECRET` and stored in a cookie — there is no explicit expiry handling in code.
- Database connection is opened in `server.js` via `src/db/db.js`.
