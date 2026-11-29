# ♟ Chess Sathish 75

**Owner: Sathish** · Copyright © 2026 Sathish · All rights reserved

A complete chess game offering **three ways to play**:

| Mode | How | Needs internet? |
|---|---|---|
| 🎮 **Offline** | Double-click `index.html` | No — works offline |
| 🤖 **vs Computer** | Play inside `index.html` (Easy / Normal / Hard) | No |
| 🌍 **Online multiplayer** | Run `node server.js`, then open the site | Yes |

Online mode lets **any number of humans play each other** — quick match with a
random player anywhere in the world, or a **private room code** you share with a
friend. There is also a live chat, resign and rematch.

![Lobby](screenshot-lobby.png)
![Board](screenshot-online.png)

---

## ✨ Features

**Chess rules — complete and correct**
- Normal moves, captures, pawn double-step
- Castling (both sides, with all legality checks)
- En passant
- Promotion to Queen / Rook / Bishop / Knight (with a picker)
- Check, checkmate, stalemate
- Draw by 50-move rule, threefold repetition, insufficient material

**Offline app (`index.html`)**
- One single file — no installation, internet connection, ads, or login required
- Computer opponent with 3 levels (Easy / Normal / Hard)
- Two players on the same device
- Undo, Hint, Flip board
- Move list in real chess notation (`Nf3`, `O-O`, `exd5`, `Qh4#`)
- Captured pieces + material advantage
- Mobile / tablet / laptop responsive

**Online server (`server.js`)**
- Quick match + private rooms with 6-character codes
- **Server-side referee** — every move is validated on the server, so a player
  cannot cheat by editing the browser
- Live chat, resign, rematch, rejoin-by-link invites (`/?room=CODE`)
- Handles disconnects gracefully, for example: “Rahul left the game”
- Shows how many players are online

**Engine**
- Written from scratch in plain JavaScript, without a chess library
- Negamax + alpha-beta pruning + quiescence search + piece-square tables
- Move generation verified against the standard **perft** test suite
  (start position 197,281 nodes at depth 4, Kiwipete, and 4 more critical
  positions — all exact). Run `npm test` to check it yourself.

---

## 🚀 Run it on your laptop

### 1. Offline only (simplest)
Double-click **`index.html`**. That's it.

### 2. With online multiplayer
```bash
npm install     # Installs the only package: ws
npm start       # Starts the server
```
Open **http://localhost:3000**

- `http://localhost:3000` → online version
- `http://localhost:3000/offline` → offline version

To play with a friend on the same Wi-Fi, give them
`http://YOUR-LAPTOP-IP:3000`.

### 3. Let players anywhere in the world join
The server must be reachable from the internet. Any of these work:

| Option | What to do |
|---|---|
| **Render** (free) | New → Web Service → Connect GitHub repository → Build: `npm install` → Start: `npm start`. Render provides a public `https://…onrender.com` URL. |
| **Railway** | New Project → Deploy from GitHub repository. Railway automatically detects Node.js. |
| **Fly.io / VPS** | `fly launch` or `node server.js` behind nginx. The server reads `process.env.PORT`. |
| **ngrok** (quick test) | Run `npm start`, then `ngrok http 3000` — share the public URL it prints. |

Once deployed, **everyone with the link can play against other people** — quick match pairs
people automatically, and private rooms work with the shareable invite link.

---

## 📤 Put this on GitHub

If GitHub is not connected to this workspace, push the project yourself.

**Step 1 — create an empty repository**

Go to <https://github.com/new>, enter `chess-sathish-75` as the repository name,
select **Public**, do **not** select **Add a README**, and create the repository.

**Step 2 — push this folder**

```bash
cd chess-sathish-75
git init
git add .
git commit -m "Chess Sathish 75 — offline chess + online human multiplayer"
git branch -M main
git remote add origin https://github.com/sathishkumarsakthivel755-tech/chess-sathish-75.git
git push -u origin main
```

Replace `sathishkumarsakthivel755-tech` with your GitHub username. If Git asks
for a password, use a **Personal Access Token** (GitHub → Settings → Developer
settings → Personal access tokens → Tokens (classic) → select `repo`) instead
of your account password.

*(A Git repository may already be initialized with an initial commit. If
`git init` reports “Reinitialized existing Git repository,” continue with
`git add .`.)*

**Step 3 — free website from the repo (optional)**

Repository → **Settings → Pages → Build and deployment → Deploy from a branch**
→ select `main` / `(root)` → **Save**. Your offline game becomes available at:
`https://sathishkumarsakthivel755-tech.github.io/chess-sathish-75/`

> ⚠️ GitHub Pages only serves static files, so **online multiplayer needs the
> Node server** (Render / Railway / your own machine). The offline game and the
> computer opponent work perfectly on Pages.

---

## 📁 Project structure

```
chess-sathish-75/
├── index.html          ← offline game (single file, just open it)
├── server.js           ← online multiplayer server (Node + ws)
├── public/
│   └── play.html       ← online game page (served by server.js)
├── src/
│   ├── engine.js       ← chess rules + AI (shared by client and server)
│   ├── ui.js           ← board, panels, interaction
│   ├── online.js       ← WebSocket client, lobby, chat
│   ├── styles.css      ← base design
│   ├── online.css      ← lobby / chat / room-bar styles
│   ├── template.html   ← offline HTML shell
│   └── template-online.html ← online HTML shell
├── build.js            ← rebuilds index.html + public/play.html from src/
├── test-perft.js       ← engine correctness tests (all passing)
├── package.json
├── LICENSE
└── README.md
```

Rebuild the single files after editing anything in `src/`:

```bash
npm run build
```

Test the engine:

```bash
npm test
```

---

## 🔌 Server protocol (short version)

WebSocket messages, JSON.

Client → server: `hello`, `quick`, `create`, `join` with a room code,
`move` with `from`, `to`, and optional promotion, `chat`, `resign`, `rematch`,
and `leave`

Server → client: `welcome`, `online{n}`, `searching`, `created{code}`,
`start{code,color,names,fen,sans,status}`, `state{fen,sans,last,turn,status}`,
`chat{name,text}`, `left{name}`, `error{text}`

The server keeps the authoritative position, validates every move with the same
engine the browser uses, and broadcasts the resulting FEN — so both players
always see the same board.

---

## ⌨️ Shortcuts

`N` new game · `U` undo · `F` flip board · `Esc` cancel selection

---

## 📄 License

Proprietary — **© 2026 Sathish. All rights reserved.** See [LICENSE](LICENSE).

You may use it, play it and host it for personal use. You may not sell it or
publish it as your own work. The name **"Chess Sathish 75"** and the owner credit
must stay in the app.

---

Made with ♟ by **Sathish**. 
