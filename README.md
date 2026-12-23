# DineDesk Menu Assistant

A restaurant menu page with an AI assistant powered by
[TensorPass AI Connect](https://github.com/tensorpass/aiconnect)
(`@tensorpass/aiconnect` + `@tensorpass/aiconnect-react`, v0.1.26).

The idea: a restaurant wants an AI chat that answers menu questions, but
does not want to pay per answer or hold a provider API key. With AI Connect,
each answer runs on the visitor's own ChatGPT / Claude / Gemini account
(through the AI Wallet extension), and the model searches the real menu
through tools the page provides.

## What it does

- Menu page (Next.js 16, React 19, TypeScript) with category tabs:
  starters, mains, grill, desserts, drinks — prices in PKR.
- `AiChatPopup` chat with suggestion chips ("Something spicy under Rs 800").
- Two in-page tools the visitor's model calls through the SDK tool loop:
  - `search_menu(query, max_price_pkr, tag)` — filter by words, budget, or
    tag (spicy / vegetarian / gluten-free / chef-special / kids)
  - `get_menu_item(id)` — full details: price, calories, prep time
- System prompt that forces tool use before recommending, forbids invented
  dishes/prices, and handles allergy questions safely.

## Run it

```bash
npm install
cp .env.example .env.local   # optional, see site key below
npm run dev                  # http://localhost:3000
```

To try the chat you need the **AI Wallet** browser extension with one AI
account connected (ChatGPT, Claude, Gemini, Grok, OpenRouter, or an API
key). Click "Ask the menu", approve the site in the wallet, ask away.

### Site key (optional but recommended)

Without a site key the chat works for AI Wallet visitors. A free public
site key (`tpk_...`) adds 3 free answers/day for visitors with no wallet
and TensorPass sign-in. Create one (sign-in in your browser, ~2 minutes):

```bash
npx @tensorpass/aiconnect site-key your-domain.example
```

Put it in `.env.local` as `NEXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_...`.
The key works on `https://<domain>` and on `http://localhost` at any port.

## Screenshots

_TODO after first run with AI Wallet connected:_
1. Menu page with category tabs
2. Chat popup open with suggestion chips
3. A tool call in flight ("Searching the menu") and the streamed answer

## What I learned / SDK friction notes

Honest notes from integrating v0.1.26 into a fresh Next.js app:

1. **The React quickstart is Vite-shaped.** The README's React example uses
   `import.meta.env` and `createRoot`; Next.js users must translate to
   `process.env.NEXT_PUBLIC_...` and a `"use client"` provider component.
   A linked Next.js quickstart exists in the docs, but the README itself
   doesn't show the App Router pattern. SSR worked fine once the provider
   was a client component — no `dynamic(..., { ssr: false })` needed.
2. **React 19 is required** for `@tensorpass/aiconnect-react`. Fine for new
   apps; a blocker for the many restaurant sites still on React 18. The
   Web Components package is the escape hatch, but that trade-off isn't
   spelled out next to the install command.
3. **In-page tools are under-documented for React.** The README documents
   the `tools` property (`listTools`/`callTool`) for Web Components and
   `mcp="/api/mcp"` for React. The React modules also accept a `tools`
   prop typed as `ToolSource` — I found it in the `.d.ts`, not the README.
   For a menu that already lives in the page, in-page tools avoid standing
   up an MCP server; worth one README paragraph.
4. **No-key behaviour is graceful but quiet.** Without a site key the SDK
   logs a console warning (from 0.1.25) and wallet visitors still work.
   During development it's easy to miss that free answers/sign-in are off
   until you read the site-key section carefully.
5. **Tool result shape:** `callTool` returning a JSON string worked as
   documented; throwing an `Error` surfaces as a tool error to the model,
   which is the right behaviour for unknown ids.

## Stack

Next.js 16 · React 19 · TypeScript · @tensorpass/aiconnect 0.1.26 ·
@tensorpass/aiconnect-react 0.1.26. No server API key, no database.
