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

This repository contains the frontend. A static server displays the interface. Hosted chat, health checks and the community feed depend on separate services.

| Endpoint | Purpose |
| --- | --- |
| /api/chat | Stream assistant replies |
| /api/health | Check service availability |
| /api/tweets | Fetch community updates |
