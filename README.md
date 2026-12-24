# PX Helper · PrismaX AI Assistant

A community guide to PrismaX with streaming AI chat, saved conversations, voice playback and links to project resources.

[Explore PX Helper](https://azitt90-pxhelper.vercel.app/)

[![PX Helper · PrismaX AI Assistant screenshot](preview.jpg)](https://azitt90-pxhelper.vercel.app/)

## Run locally

From the repository root, start a static server with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/) in a modern browser.

## Chat and privacy

Choose a provider in Settings. Access keys A, B and C correspond to Gemini, OpenRouter and Groq. The browser build includes no provider keys. If you choose direct provider mode, use a restricted personal key only in a trusted local copy. Keys stay in session storage for the current tab. Chat history is saved locally and prompts are sent to the chosen service.

For a shared deployment, keep provider credentials on a protected backend. Never commit them to the repository. Markdown is rendered with Marked and filtered through DOMPurify. Both libraries and their licenses are in [vendor](vendor/).

## Service dependencies

The static server displays the interface. To run the API as well, install Node.js, run `npm ci` and start `npx vercel dev` from the project root.

The server answers PrismaX questions from the bundled guide and recent updates without a key. Guide replies are labeled and use retrieval, not a language model. For generated answers, set `GROQ_API_KEY` in the Vercel production environment and redeploy. Alternatively enable `ENABLE_AI_GATEWAY=true` on an eligible Vercel account with AI Gateway access. Never publish credentials. Hosted providers can retain messages for model improvement.

The feed checks the public PrismaX X timeline and official blog. It labels the source, caches responses briefly and falls back to saved content during outages. An in-memory chat limit applies per running instance. Configure deployment-wide limits before using a paid provider.

| Endpoint | Purpose |
| --- | --- |
| /api/chat | Stream assistant replies |
| /api/health | Check service availability |
| /api/tweets | Fetch community updates |
