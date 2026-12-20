# Awesome Desktop AI Assistants [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of desktop AI assistants and AI-powered productivity tools for macOS, Windows, and Linux in 2026.

Curated by the community. This list aims for neutrality: products are described by what they do, not ranked. Categories overlap intentionally and many tools fit multiple sections — a screen-aware floating bar can also be an EU-hosted privacy product, an open-source local-LLM runner can also be a multi-model router. Where that happens, the entry appears in each relevant section so readers browsing by need (not by name) can still find it.

Scope: native desktop apps and installable web apps on macOS, Windows, and Linux. Mobile-only and browser-extension-only products are mentioned for context but kept in their own short sections so they don't crowd out the main desktop catalog.

**Last verified:** May 2026.

**Legend:** 🍎 macOS · 🪟 Windows · 🐧 Linux · 🌐 Web · 📱 Mobile · 🔓 Open source · 🇪🇺 EU-hosted

## Search online

[Open the Desktop AI Directory](https://desktop-ai-directory.mihai82746.chatgpt.site) to search by task, filter by platform or open-source status and compare up to three tools. Matching results are grouped by name. Each result shows the first matching category listing.

Download all listings as [CSV](web/catalog.csv) or [JSON](web/catalog.json). The files include cross-listings. The hosted directory is a snapshot updated on publication.

## Search offline

Clone this repository and run these commands from its root with Python 3.10 or later. No packages or network access are needed after checkout.

```sh
python3 catalog.py "notes" --tag linux
python3 catalog.py --tag open-source --tag linux --json > tools.json
python3 catalog.py --check
```

Search matches text in names, categories and descriptions. Repeat `--tag` to require every selected badge. Run `python3 catalog.py --help` for tag names. JSON contains one record per category listing, so a tool can appear more than once. Badges reflect the catalog snapshot. Verify current availability and licensing with the vendor.

## Contents

- [Floating bar / hotkey assistants](#floating-bar--hotkey-assistants)
- [Chat-style desktop apps](#chat-style-desktop-apps)
- [Screen-aware AI](#screen-aware-ai)
- [Voice-first assistants](#voice-first-assistants)
- [Code-focused assistants](#code-focused-assistants)
- [Note-taking + memory](#note-taking--memory)
- [Meeting + transcription](#meeting--transcription)
- [Workflow automation](#workflow-automation)
- [Privacy-first / EU-hosted](#privacy-first--eu-hosted)
- [Open source / self-hosted](#open-source--self-hosted)
- [Multi-model routers (BYOK)](#multi-model-routers-byok)
- [Mobile companions](#mobile-companions)
- [App-launcher AI](#app-launcher-ai)
- [Email AI](#email-ai)
- [Browser-integrated AI](#browser-integrated-ai)
- [Tools by use case](#tools-by-use-case)
- [Tools by license](#tools-by-license)
- [Tools by platform](#tools-by-platform)
- [How to use this list](#how-to-use-this-list)
- [Inclusion criteria](#inclusion-criteria)
- [Notable absences](#notable-absences)
- [Contributing](#contributing)

## Floating bar / hotkey assistants

Always-available helpers that live in a floating window, menu bar, or toolbar overlay, summoned by a global shortcut. Designed to stay out of the way until invoked.

**Open source / freely modifiable**

- **[Witsy](https://witsyai.com)** 🔓 🍎 🪟 🐧 — Cross-platform desktop AI assistant with BYOK support for multiple model providers and a floating prompt anchor.

**Commercial**

- **[Alfred](https://www.alfredapp.com)** 🍎 — Long-running macOS launcher with a workflow ecosystem and third-party AI extensions that turn it into a hotkey-driven assistant.
- **[AnyBox](https://anybox.app)** 🍎 — Clipboard and bookmark manager with AI summarization and tagging accessible via a global hotkey.
- **[AtAt](https://atatapp.com/)** 🍎 — Sends selected text, screenshots and Finder files to AI agents via the `@@` shortcut.
- **[BoltAI](https://boltai.com)** 🍎 — Native Mac client with a floating "AI Inline" mode that lets you summon any BYOK model into any text field.
- **[Cluely](https://cluely.com)** 🍎 🪟 — Transparent always-on-top overlay that watches the screen and offers real-time suggestions during meetings and interviews.
- **[Crade](https://crade.ai)** 🍎 — Floating-bar AI assistant focused on file-grounded answers and quick context capture.
- **[Dottie](https://dottie.ai)** 🍎 — Writing-focused floating bar that rewrites, proofreads, and continues text in any app.
- **[Friday](https://friday.app)** 🍎 — Productivity-oriented hotkey assistant that bundles calendar, tasks, and AI Q&A behind a single shortcut.
- **[Highlight AI](https://highlightai.com)** 🍎 🪟 — Always-on context-capture assistant with audio transcription and a Spotlight-style hotkey for asking about whatever's on screen.
- **[Jarvis](https://getjarvis.eu)** 🇪🇺 🍎 🪟 🐧 — EU-hosted floating-bar assistant with screen capture and 30+ cloud connectors (Gmail, Calendar, Drive, Slack, Notion, GitHub, etc.).
- **[MacGPT](https://www.macgpt.com)** 🍎 — Lightweight menu-bar and inline GPT wrapper for macOS with global-shortcut summoning.
- **[Quill](https://quillbot.com)** 🍎 🪟 🌐 — Writing assistant with a hotkey overlay for rewriting, summarization, and grammar fixes inside any app.
- **[Raycast AI](https://raycast.com/ai)** 🍎 🪟 — Spotlight-replacement launcher with built-in AI chat, Quick AI commands, and AI Extensions for connected apps.
- **[Saner.AI](https://saner.ai)** 🍎 🪟 — Memory-focused hotkey assistant that builds a personal knowledge graph from notes, emails, and chats.
- **[Spotlight](https://support.apple.com/guide/mac-help/search-with-spotlight-mchlp1008/mac)** 🍎 — Apple's built-in launcher, now surfacing Apple Intelligence answers, summaries, and writing tools alongside file search.
- **[TypingMind](https://www.typingmind.com)** 🍎 🪟 🌐 — Multi-model chat client installable as a PWA with a global hotkey extension and plugin marketplace.
- **[Wispr Flow](https://wisprflow.ai)** 🍎 🪟 — Voice-to-text overlay with AI cleanup that fires from a hotkey and types into any focused field.

## Chat-style desktop apps

Native desktop clients oriented around a conversational chat interface, typically a sidebar or full-window experience.

**Open source / freely modifiable**

- **[Jan](https://jan.ai)** 🔓 🍎 🪟 🐧 — Open-source ChatGPT-style desktop app that runs local models out of the box and supports remote provider keys.
- **[LM Studio](https://lmstudio.ai)** 🍎 🪟 🐧 — Native desktop app for downloading and chatting with local open-weight models, with an OpenAI-compatible local server.

**Commercial**

- **[Aleph Alpha](https://aleph-alpha.com)** 🇪🇺 🌐 — German enterprise AI provider with desktop-installable Pharia chat UI for regulated industries.
- **[ChatGPT Desktop](https://openai.com/chatgpt/desktop/)** 🍎 🪟 — OpenAI's native desktop client with Companion mode for screen sharing and developer integrations.
- **[Claude Desktop](https://claude.ai/download)** 🍎 🪟 — Anthropic's native client with Model Context Protocol (MCP) support and local tool integration.
- **[Gemini Desktop](https://gemini.google.com)** 🍎 🪟 🌐 — Google's Gemini available as an installable web app with native shortcuts and OS-level summon.
- **[Krea Chat](https://www.krea.ai)** 🌐 — Creative-tools workspace with a chat front-end for image, video, and edit workflows.
- **[Mistral Le Chat](https://chat.mistral.ai)** 🇪🇺 🌐 📱 — Mistral's flagship chat experience, web-first with native mobile apps and an installable PWA on desktop.
- **[Perplexity Desktop](https://www.perplexity.ai/download)** 🍎 🪟 — Search-grounded answer engine with a native desktop client and Comet browser.
- **[Pi](https://pi.ai)** 🌐 📱 — Inflection AI's conversational assistant with installable web app for desktop and dedicated mobile clients.
- **[Pieces for Developers](https://pieces.app)** 🍎 🪟 🐧 — Developer-focused desktop hub combining snippets, chat, and screenshot OCR with multiple LLM backends.

## Screen-aware AI

Assistants that read, capture, or continuously observe the user's screen to provide context-aware help.

**Open source / freely modifiable**

- **[Continue.dev](https://continue.dev)** 🔓 🍎 🪟 🐧 — Open-source IDE assistant that's editor-aware: it reads open files, terminals, and selection to ground its answers.

**Commercial**

- **[Apple Intelligence](https://www.apple.com/apple-intelligence/)** 🍎 — On-device screen context for supported Apple apps via Writing Tools and ChatGPT handoff in supported macOS versions.
- **[ChatGPT Vision](https://openai.com/chatgpt)** 🍎 🪟 — Manual screenshot upload and Companion screen-share in the desktop client for visual Q&A.
- **[Cluely](https://cluely.com)** 🍎 🪟 — Transparent overlay that watches the screen and prompts answers during live calls.
- **[Frizz](https://frizz.ai)** 🍎 — Early-stage screen-context assistant that turns selections into queries.
- **[Highlight AI](https://highlightai.com)** 🍎 🪟 — Continuous screen-context capture with rolling audio buffer and hotkey-summoned chat.
- **[Jarvis](https://getjarvis.eu)** 🇪🇺 🍎 🪟 🐧 — Screenshot-based screen awareness with optional region selection and OCR before sending to the model.
- **[Microsoft Copilot Vision](https://www.microsoft.com/copilot)** 🪟 — Edge-integrated screen vision that can see and discuss browser tabs alongside the Windows Copilot key.
- **[Pi with Vision](https://pi.ai)** 🌐 — Adds screen-share capability to the conversational interface in supported clients.

## Voice-first assistants

Tools that take voice as their primary input modality, ranging from dictation overlays to fully spoken conversation.

**Open source / freely modifiable**

- **[Whisper.cpp](https://github.com/ggerganov/whisper.cpp)** 🔓 🍎 🪟 🐧 — High-performance C/C++ port of OpenAI Whisper used by many local transcription apps; runnable as a CLI on every desktop.

**Commercial**

- **[Aiko](https://sindresorhus.com/aiko)** 🍎 — Local Whisper transcription app with one-click file or microphone capture and AI-assisted cleanup.
- **[DictaFlow](https://dictaflow.io)** 🍎 🪟 — Hold-to-talk dictation with custom vocabulary and typing output for Citrix/RDP.
- **[Fireflies.ai](https://fireflies.ai)** 🌐 📱 — Meeting transcription and summarization with a desktop helper for live capture across Zoom, Meet, and Teams.
- **[Granola](https://granola.ai)** 🍎 🪟 — AI meeting notes that listen alongside any video call and produce structured summaries.
- **[Halopen](https://halopen.com/)** 🍎 🪟 — Transcribes speech while a key is held and inserts the text at the cursor on release.
- **[Krisp](https://krisp.ai)** 🍎 🪟 — Noise cancellation plus AI meeting transcription and note generation in a single desktop agent.
- **[MacWhisper](https://goodsnooze.gumroad.com/l/macwhisper)** 🍎 — Mac-native Whisper wrapper with batch transcription, podcast workflow, and AI summaries.
- **[Otter.ai](https://otter.ai)** 🍎 🌐 📱 — Long-running meeting transcription product with a desktop assistant for real-time capture and chat over transcripts.
- **[Superwhisper](https://superwhisper.com)** 🍎 — Local-first voice dictation with AI rewriting modes and per-app prompts.
- **[Voiceflow](https://www.voiceflow.com)** 🌐 — Voice-agent design platform used to build custom voice assistants for desktop and embedded apps.
- **[Wispr Flow](https://wisprflow.ai)** 🍎 🪟 — Hotkey voice-to-text with AI cleanup that types into any focused field, optimized for low-latency dictation.

## Code-focused assistants

AI assistants embedded in code editors, IDEs, terminals, or as standalone developer tools.

**Open source / freely modifiable**

- **[Aider](https://aider.chat)** 🔓 🍎 🪟 🐧 — Terminal-based AI pair programmer that edits Git repos and commits its changes.
- **[Continue.dev](https://continue.dev)** 🔓 🍎 🪟 🐧 — Open-source AI code assistant for VS Code and JetBrains with BYOK model support.
- **[OpenHands](https://github.com/All-Hands-AI/OpenHands)** 🔓 🍎 🪟 🐧 — Open-source autonomous coding agent that runs locally and integrates with multiple LLM backends.

**Commercial**

- **[Amazon Q Developer (formerly CodeWhisperer)](https://aws.amazon.com/q/developer/)** 🍎 🪟 🐧 — AWS code assistant integrated into major IDEs with cloud-aware completions and refactors.
- **[AskCodi](https://www.askcodi.com)** 🍎 🪟 🐧 — IDE plugin and web client offering code generation, explanation, and test scaffolding.
- **[Augment Code](https://www.augmentcode.com)** 🍎 🪟 🐧 — Codebase-aware coding assistant focused on large monorepos with context retrieval across millions of lines.
- **[Bito](https://bito.ai)** 🍎 🪟 🐧 — IDE plugin for code review, generation, and AI commit assistance across VS Code, JetBrains, and the CLI.
- **[Codeium](https://codeium.com)** 🍎 🪟 🐧 — Free AI code completion plugin supporting most popular IDEs.
- **[CodiumAI / Qodo](https://www.qodo.ai)** 🍎 🪟 🐧 — Code-integrity assistant emphasizing test generation, PR review, and behavior coverage.
- **[Cursor](https://cursor.com)** 🍎 🪟 🐧 — AI-first code editor fork of VS Code with Composer multi-file agent and inline edits.
- **[GitHub Copilot](https://github.com/features/copilot)** 🍎 🪟 🐧 — Microsoft/GitHub AI pair programmer available across VS Code, JetBrains, Vim, and Visual Studio.
- **[Replit AI](https://replit.com/ai)** 🌐 — Cloud IDE with built-in AI agent, available as an installable desktop PWA.
- **[Sourcegraph Cody](https://sourcegraph.com/cody)** 🍎 🪟 🐧 — AI assistant tuned for large codebases with deep code-search grounding.
- **[Tabnine](https://www.tabnine.com)** 🍎 🪟 🐧 — Long-running AI completion product with on-prem and air-gapped deployment options.
- **[Windsurf](https://windsurf.com)** 🍎 🪟 🐧 — AI code editor from the Codeium team with Cascade agent mode and supercomplete.

## Note-taking + memory

Note apps and personal knowledge tools with AI generation, summarization, retrieval, or long-term memory built in.

**Open source / freely modifiable**

- **[Anytype](https://anytype.io)** 🔓 🍎 🪟 🐧 📱 — Local-first, P2P notes and objects platform with experimental AI features for summarization and search.
- **[Logseq](https://logseq.com)** 🔓 🍎 🪟 🐧 — Open-source outliner and knowledge graph with community-built AI plugins for chat-over-notes.
- **[Obsidian](https://obsidian.md)** 🍎 🪟 🐧 — Local-first Markdown note app with a rich plugin ecosystem of AI assistants (Smart Connections, Copilot, Text Generator, etc.).

**Commercial**

- **[Capacities](https://capacities.io)** 🍎 🪟 🌐 — Object-based notes app with AI commands for summarization and entity extraction.
- **[HelloPushpin / Pushpin](https://www.hellopushpin.com)** 🍎 — Mac quick-capture and AI search over personal notes and links.
- **[Jarvis](https://getjarvis.eu)** 🇪🇺 🍎 🪟 🐧 — Floating assistant with persistent memory layers that learn from your conversations and connected app data.
- **[Mem](https://get.mem.ai)** 🍎 🪟 🌐 — AI-native note-taking that auto-organizes and answers questions across your second brain.
- **[Notion AI](https://www.notion.so/product/ai)** 🍎 🪟 🌐 — AI features inside the Notion workspace for writing, Q&A, and database actions.
- **[Reflect](https://reflect.app)** 🍎 🪟 📱 — Daily-note app with built-in GPT-powered chat and backlinks.
- **[Remio](https://remio.ai)** 🍎 🪟 — Searches files, webpages, meeting notes and other saved context with local or cloud models.
- **[Roam Research](https://roamresearch.com)** 🌐 — Bidirectional-linking outliner with first-party AI add-ons and many community AI extensions.
- **[Saner.AI](https://saner.ai)** 🍎 🪟 — Personal memory assistant that builds a knowledge graph from your notes, chats, and connected apps.
- **[Screenpipe](https://screenpipe.com)** 🍎 🪟 🐧 — Captures screen and audio locally for AI search, with optional cloud features that can transmit context.
- **[Tana](https://tana.inc)** 🍎 🌐 — Outliner with supertags and built-in AI commands for entity extraction and Q&A.

## Meeting + transcription

AI assistants for live meeting capture, post-call summarization, action-item extraction, and CRM sync.

**Commercial**

- **[Avoma](https://www.avoma.com)** 🌐 — Meeting lifecycle assistant covering scheduling, recording, transcription, and revenue intelligence.
- **[echo99](https://www.echo99.app/)** 🍎 — Records calls and creates speaker-labelled transcripts and meeting summaries on the Mac.
- **[Fathom](https://fathom.video)** 🌐 — Free meeting recorder with AI summaries and CRM sync, popular as a Zoom companion.
- **[Fireflies.ai](https://fireflies.ai)** 🌐 📱 — Multi-platform meeting bot with summaries, search, and integrations across CRMs.
- **[Granola](https://granola.ai)** 🍎 🪟 — Note-first meeting assistant that augments your typed notes with AI-generated structure.
- **[Krisp](https://krisp.ai)** 🍎 🪟 — Noise-cancellation utility that's grown into a full meeting AI with summaries and recordings.
- **[Limitless AI](https://www.limitless.ai)** 🍎 🪟 — Always-listening meeting companion with an optional wearable pendant and personalized recall.
- **[Otter.ai](https://otter.ai)** 🍎 🌐 📱 — One of the original AI meeting transcription products with chat-over-transcripts.
- **[Read.ai](https://read.ai)** 🌐 — Meeting analytics platform with summaries, sentiment, and topic tracking.
- **[Spinach](https://www.spinach.io)** 🌐 — Sales- and engineering-standup-focused meeting assistant with templated outputs.
- **[Tactiq](https://tactiq.io)** 🌐 — Browser-based live transcription and AI follow-up for Google Meet, Zoom, and Teams.

## Workflow automation

Tools where AI is wired into multi-step automations across apps. Many ship cloud-only, with a desktop helper or installable web app.

**Open source / freely modifiable**

- **[Activepieces](https://www.activepieces.com)** 🔓 🌐 — Open-source workflow automation alternative to Zapier with AI step blocks.
- **[n8n](https://n8n.io)** 🔓 🍎 🪟 🐧 🌐 — Fair-code workflow automation platform with self-hostable desktop and server install and dedicated AI Agent nodes.

**Commercial**

- **[Bardeen](https://www.bardeen.ai)** 🌐 — Browser- and desktop-companion automation platform with an AI agent that builds and runs workflows.
- **[Browse AI](https://www.browse.ai)** 🌐 — Web data extraction and monitoring with AI agents that turn pages into structured data.
- **[Lindy AI](https://www.lindy.ai)** 🌐 — Build-your-own AI employee platform with email, calendar, and CRM triggers.
- **[Make](https://www.make.com)** 🌐 — Visual automation platform with AI modules and OpenAI/Anthropic integrations.
- **[Relay.app](https://www.relay.app)** 🌐 — Automation platform with AI steps and explicit human-in-the-loop checkpoints.
- **[Zapier](https://zapier.com/ai)** 🌐 — Long-running automation hub with AI actions, Copilot builder, and Zapier Agents.

## Privacy-first / EU-hosted

Vendors that emphasize local execution, European hosting, or strong data-residency guarantees.

**Open source / freely modifiable**

- **[Brave Leo](https://brave.com/leo/)** 🔓 🍎 🪟 🐧 — Privacy-focused AI assistant built into the Brave browser with anonymous routing and BYOK support.
- **[Jan](https://jan.ai)** 🔓 🍎 🪟 🐧 — Open-source desktop AI that runs entirely offline against local models by default.
- **[LocalAI](https://localai.io)** 🔓 🍎 🪟 🐧 — OpenAI-compatible API gateway for running open-weight models locally with no data leaving the machine.
- **[Ollama](https://ollama.com)** 🔓 🍎 🪟 🐧 — Local LLM runner with a simple CLI and growing ecosystem of desktop front-ends.

**Commercial**

- **[Aleph Alpha](https://aleph-alpha.com)** 🇪🇺 🌐 — German sovereign-AI provider for enterprises in regulated EU industries.
- **[DeepL Write](https://www.deepl.com/write)** 🇪🇺 🍎 🪟 🌐 — German AI writing assistant with strict EU data handling, desktop and browser clients.
- **[Jarvis](https://getjarvis.eu)** 🇪🇺 🍎 🪟 🐧 — EU-hosted floating assistant with GDPR-first defaults, encrypted token storage, and EU model routing.
- **[Local AI Studio](https://localaistudio.com)** 🍎 🪟 🐧 — Desktop app for running and managing local model deployments with privacy guarantees.
- **[Mistral Le Chat](https://chat.mistral.ai)** 🇪🇺 🌐 📱 — French chat product backed by Mistral's open-weight and proprietary models.
- **[Lumo in Proton Mail (formerly Proton Scribe)](https://proton.me/support/lumo-in-mail-writing-assistant)** 🇪🇺 🍎 🪟 🐧 🌐 — Drafts and revises messages inside Proton Mail.

## Open source / self-hosted

Projects with permissive licenses or self-hostable architectures so the operator controls the deployment.

**Self-hosted UIs**

- **[AnythingLLM](https://anythingllm.com)** 🔓 🍎 🪟 🐧 — Self-hostable AI desktop and server app with document chat, agents, and multi-user workspaces.
- **[BetterChatGPT](https://github.com/ztjhz/BetterChatGPT)** 🔓 🌐 — Open-source web UI for OpenAI-compatible APIs, deployable as a desktop PWA.
- **[Chatbot UI](https://github.com/mckaywrigley/chatbot-ui)** 🔓 🌐 — Popular open-source chat UI template that can be self-hosted and packaged for desktop.
- **[Hugging Chat](https://huggingface.co/chat)** 🔓 🌐 — Hugging Face's open chat interface fronting open-weight models, installable as a PWA.
- **[Jan](https://jan.ai)** 🔓 🍎 🪟 🐧 — Open-source ChatGPT-alternative with built-in local model serving and remote provider keys.
- **[KoboldAI](https://github.com/KoboldAI/KoboldAI-Client)** 🔓 🍎 🪟 🐧 — Long-running open-source local AI client originally focused on story generation, now with chat modes.
- **[LibreChat](https://www.librechat.ai)** 🔓 🌐 — Self-hostable, multi-provider clone of ChatGPT with plugins, presets, and multi-user auth.
- **[OpenWebUI](https://openwebui.com)** 🔓 🌐 — Polished web UI for Ollama and OpenAI-compatible backends, runnable in Docker on any desktop.
- **[Orkas](https://orkas.ai/)** 🔓 🍎 🪟 — Coordinates specialist AI agents through a desktop chat workspace.
- **[OSTUM Desktop](https://ranis2023.github.io/ostum-desktop/en/)** 🔓 🪟 — Runs a local model for chat, photo analysis and document review on Windows.
- **[text-generation-webui](https://github.com/oobabooga/text-generation-webui)** 🔓 🍎 🪟 🐧 — Gradio-based local LLM web UI ("oobabooga") with deep configuration for power users.

**Local model runtimes**

- **[GPT4All](https://www.nomic.ai/gpt4all)** 🔓 🍎 🪟 🐧 — Cross-platform desktop app for running local open-weight models with built-in chat and RAG.
- **[LM Studio](https://lmstudio.ai)** 🍎 🪟 🐧 — Native desktop app for downloading, running, and serving local models.
- **[LocalAI](https://localai.io)** 🔓 🍎 🪟 🐧 — OpenAI-compatible local model gateway supporting LLMs, embeddings, vision, and audio.
- **[Ollama](https://ollama.com)** 🔓 🍎 🪟 🐧 — Simple CLI and HTTP server for running open-weight models locally, embedded by many desktop UIs.

**Code-focused open source**

- **[Aider](https://aider.chat)** 🔓 🍎 🪟 🐧 — Terminal AI pair programmer with Git integration.
- **[Continue.dev](https://continue.dev)** 🔓 🍎 🪟 🐧 — Open-source AI assistant for VS Code and JetBrains.
- **[OpenHands](https://github.com/All-Hands-AI/OpenHands)** 🔓 🍎 🪟 🐧 — Open-source autonomous coding agent platform.

## Multi-model routers (BYOK)

Tools that act as a model-agnostic front-end, letting you bring your own keys to OpenAI, Anthropic, Google, Mistral, local models, and more.

**Open source / freely modifiable**

- **[Cline](https://cline.bot)** 🔓 🍎 🪟 🐧 — Open-source coding agent for VS Code that works with any LLM provider via API keys.
- **[LibreChat](https://www.librechat.ai)** 🔓 🌐 — Self-hostable multi-provider chat with presets, agents, and plugin tools.
- **[Witsy](https://witsyai.com)** 🔓 🍎 🪟 🐧 — Cross-platform desktop AI client supporting OpenAI, Anthropic, Mistral, Ollama, and more behind one UI.

**Commercial**

- **[BoltAI](https://boltai.com)** 🍎 — Mac-native multi-model client with first-class BYOK support.
- **[Chatbox](https://chatboxai.app)** 🍎 🪟 🐧 — Desktop AI client supporting multiple LLM providers and local Ollama backends.
- **[Jarvis](https://getjarvis.eu)** 🇪🇺 🍎 🪟 🐧 — EU floating assistant with internal multi-model routing across providers, optimized per request.
- **[OpenRouter](https://openrouter.ai)** 🌐 — Routing service exposing dozens of models behind one OpenAI-compatible API used by most BYOK desktop clients.
- **[TypingMind](https://www.typingmind.com)** 🍎 🪟 🌐 — BYOK chat client with a plugin marketplace and offline-capable PWA.

## Mobile companions

Mobile-only or mobile-first AI clients that sync with a desktop workflow but aren't themselves desktop apps. Included for completeness because most desktop users will pair one of these on their phone.

- **[ChatGPT iOS / Android](https://chatgpt.com/download/)** 📱 — Official OpenAI mobile clients with voice mode and camera input.
- **[Claude iOS / Android](https://claude.ai/download)** 📱 — Anthropic's official mobile clients with vision and Projects.
- **[Perplexity iOS / Android](https://www.perplexity.ai)** 📱 — Mobile search-assistant app from Perplexity.
- **[Pi mobile](https://pi.ai)** 📱 — Inflection's conversational mobile app emphasizing voice.
- **[Poe](https://poe.com)** 📱 🌐 — Quora's multi-bot client offering many third-party AIs in one mobile app.

## App-launcher AI

Spotlight-style launchers that have grown AI features. These overlap heavily with the floating-bar category but are listed separately because launching apps and files is still their primary job.

- **[Alfred](https://www.alfredapp.com)** 🍎 — Classic macOS launcher with a workflow ecosystem hosting many community AI extensions.
- **[BetterTouchTool](https://folivora.ai)** 🍎 — Mac customization tool with floating menus that can call OpenAI-compatible APIs.
- **[Raycast AI](https://raycast.com/ai)** 🍎 🪟 — Cross-platform launcher with built-in AI chat, Quick AI, AI Commands, and connected AI Extensions.
- **[Spotlight](https://support.apple.com/guide/mac-help/search-with-spotlight-mchlp1008/mac)** 🍎 — Apple's built-in launcher with Apple Intelligence answers and writing tools in supported regions.
- **[Ueli](https://ueli.app)** 🔓 🍎 🪟 🐧 — Open-source cross-platform launcher with plugin support for AI providers.

## Email AI

AI-powered email triage, drafting, summarization, and inbox management.

- **[Jarvis](https://getjarvis.eu)** 🇪🇺 🍎 🪟 🐧 — Floating assistant with deep Gmail and IMAP/SMTP connector support, drafting, triage, and conversation memory.
- **[SaneBox](https://www.sanebox.com)** 🌐 — Long-running AI email filtering service that organizes any mail account into focus folders.
- **[Shortwave](https://www.shortwave.com)** 🍎 🪟 🌐 — AI-native Gmail client with summary digests, AI search, and an assistant for drafting.
- **[Superhuman AI](https://superhuman.com/ai)** 🍎 🪟 📱 — Premium speed-focused email client with AI triage, instant replies, and inbox split views.

## Browser-integrated AI

AI that lives in or as a browser, sometimes blurring the line with a chat-style desktop app.

- **[Arc Search](https://arc.net/search)** 🍎 📱 — AI-summarized search built into the Arc browser.
- **[Brave Leo](https://brave.com/leo/)** 🔓 🍎 🪟 🐧 — Privacy-focused in-browser AI assistant.
- **[Dia](https://www.diabrowser.com)** 🍎 — The Browser Company's AI-first follow-up to Arc with native chat sidebar and per-tab agents.
- **[Microsoft Copilot in Edge](https://www.microsoft.com/edge)** 🍎 🪟 — Browser sidebar AI tied to the Copilot key on supported PCs.
- **[Opera Aria](https://www.opera.com/features/aria)** 🍎 🪟 🐧 — Built-in browser assistant from Opera with multi-model backends.
- **[Perplexity Comet](https://www.perplexity.ai/comet)** 🍎 🪟 — Perplexity's AI-first browser with an always-available answer sidebar.
- **[Sigma AI Browser](https://www.sigmaos.com)** 🍎 — Workspace-style Mac browser with built-in AI commands and a Spotlight-like AI bar.

## Tools by use case

Cross-reference of common desktop workflows to representative tools. Many tools listed elsewhere fit here too — this is for orientation, not exhaustive.

**Email management** — [Jarvis](https://getjarvis.eu), [Shortwave](https://www.shortwave.com), [Superhuman AI](https://superhuman.com/ai), [SaneBox](https://www.sanebox.com).

**Customer support** — [Intercom Fin](https://www.intercom.com/fin), [Help Scout AI](https://www.helpscout.com), [Ada](https://www.ada.cx), [Plain](https://www.plain.com).

**Research** — [Perplexity Desktop](https://www.perplexity.ai/download), [Elicit](https://elicit.com), [Consensus](https://consensus.app), [Scite](https://scite.ai), [Jarvis](https://getjarvis.eu) (with web connector), [Remio](https://remio.ai).

**Writing** — [Lex](https://lex.page), [Typefully](https://typefully.com), [Jasper](https://www.jasper.ai), [DeepL Write](https://www.deepl.com/write), [Quill](https://quillbot.com), [Dottie](https://dottie.ai).

**Image generation** — [Midjourney](https://www.midjourney.com), [Krea](https://www.krea.ai), [Ideogram](https://ideogram.ai), [Adobe Firefly](https://www.adobe.com/products/firefly.html), [Leonardo.Ai](https://leonardo.ai).

**Video** — [Runway](https://runwayml.com), [Pika](https://pika.art), [Higgsfield](https://higgsfield.ai), [Luma Dream Machine](https://lumalabs.ai/dream-machine).

**Coding** — [Cursor](https://cursor.com), [Windsurf](https://windsurf.com), [Continue.dev](https://continue.dev), [GitHub Copilot](https://github.com/features/copilot), [Aider](https://aider.chat).

**Meetings** — [Granola](https://granola.ai), [Fireflies.ai](https://fireflies.ai), [Otter.ai](https://otter.ai), [Fathom](https://fathom.video), [Screenpipe](https://screenpipe.com), [echo99](https://www.echo99.app/).

**Local / offline** — [Ollama](https://ollama.com), [LM Studio](https://lmstudio.ai), [Jan](https://jan.ai), [GPT4All](https://www.nomic.ai/gpt4all).

## Tools by license

**Open source (MIT, Apache 2.0, AGPL, or similar)** — [Aider](https://aider.chat), [Anytype](https://anytype.io), [AnythingLLM](https://anythingllm.com), [Brave Leo](https://brave.com/leo/), [Chatbot UI](https://github.com/mckaywrigley/chatbot-ui), [Cline](https://cline.bot), [Continue.dev](https://continue.dev), [GPT4All](https://www.nomic.ai/gpt4all), [Hugging Chat](https://huggingface.co/chat), [Jan](https://jan.ai), [KoboldAI](https://github.com/KoboldAI/KoboldAI-Client), [LibreChat](https://www.librechat.ai), [LM Studio](https://lmstudio.ai) (free tier, closed-source UI), [LocalAI](https://localai.io), [Logseq](https://logseq.com), [n8n](https://n8n.io) (fair-code), [Ollama](https://ollama.com), [OpenHands](https://github.com/All-Hands-AI/OpenHands), [OpenWebUI](https://openwebui.com), [Orkas](https://orkas.ai/), [OSTUM Desktop](https://ranis2023.github.io/ostum-desktop/en/), [text-generation-webui](https://github.com/oobabooga/text-generation-webui), [Ueli](https://ueli.app), [Whisper.cpp](https://github.com/ggerganov/whisper.cpp), [Witsy](https://witsyai.com).

**Commercial closed-source** — most products in this list, including [AtAt](https://atatapp.com/), [ChatGPT Desktop](https://openai.com/chatgpt/desktop/), [Claude Desktop](https://claude.ai/download), [Cursor](https://cursor.com), [Highlight AI](https://highlightai.com), [Jarvis](https://getjarvis.eu), [Raycast AI](https://raycast.com/ai), [Remio](https://remio.ai), [Superhuman](https://superhuman.com/ai), [Wispr Flow](https://wisprflow.ai), [Windsurf](https://windsurf.com), and others.

**Free with paid tier** — most commercial entries offer a free tier of some sort, including [ChatGPT Desktop](https://openai.com/chatgpt/desktop/), [Claude Desktop](https://claude.ai/download), [Granola](https://granola.ai), [Cursor](https://cursor.com), [Codeium](https://codeium.com), [Continue.dev](https://continue.dev), [Mistral Le Chat](https://chat.mistral.ai), [Perplexity Desktop](https://www.perplexity.ai/download), and [Raycast AI](https://raycast.com/ai).

## Tools by platform

Cross-reference by operating system. Where the same product is available on multiple platforms, it appears in each list.

**macOS-only** — [Aiko](https://sindresorhus.com/aiko), [Alfred](https://www.alfredapp.com), [AnyBox](https://anybox.app), [Apple Intelligence](https://www.apple.com/apple-intelligence/), [AtAt](https://atatapp.com/), [BoltAI](https://boltai.com), [Crade](https://crade.ai), [Dottie](https://dottie.ai), [echo99](https://www.echo99.app/), [Friday](https://friday.app), [Frizz](https://frizz.ai), [HelloPushpin](https://www.hellopushpin.com), [MacGPT](https://www.macgpt.com), [MacWhisper](https://goodsnooze.gumroad.com/l/macwhisper), [Sigma AI Browser](https://www.sigmaos.com), [Spotlight](https://support.apple.com/guide/mac-help/search-with-spotlight-mchlp1008/mac), [Superwhisper](https://superwhisper.com).

**Windows-only** — Very few — most "Windows-first" tools also ship on macOS. [Microsoft Copilot Vision](https://www.microsoft.com/copilot) is the most prominent Windows-tied AI assistant beyond OS-level Copilot integration. [OSTUM Desktop](https://ranis2023.github.io/ostum-desktop/en/) runs on Windows 10 and 11.

**Linux** — [Aider](https://aider.chat), [AnythingLLM](https://anythingllm.com), [Brave Leo](https://brave.com/leo/), [Continue.dev](https://continue.dev), [GPT4All](https://www.nomic.ai/gpt4all), [Jan](https://jan.ai), [Jarvis](https://getjarvis.eu) (AppImage), [LibreChat](https://www.librechat.ai) (self-host), [LM Studio](https://lmstudio.ai), [LocalAI](https://localai.io), [n8n](https://n8n.io), [Ollama](https://ollama.com), [OpenHands](https://github.com/All-Hands-AI/OpenHands), [OpenWebUI](https://openwebui.com), [Pieces for Developers](https://pieces.app), [Screenpipe](https://screenpipe.com), [text-generation-webui](https://github.com/oobabooga/text-generation-webui), [Ueli](https://ueli.app), [Witsy](https://witsyai.com).

**Cross-platform (macOS + Windows + Linux)** — [Aider](https://aider.chat), [AnythingLLM](https://anythingllm.com), [Brave Leo](https://brave.com/leo/), [Codeium](https://codeium.com), [Continue.dev](https://continue.dev), [Cursor](https://cursor.com), [GitHub Copilot](https://github.com/features/copilot), [GPT4All](https://www.nomic.ai/gpt4all), [Jan](https://jan.ai), [Jarvis](https://getjarvis.eu), [LM Studio](https://lmstudio.ai), [LocalAI](https://localai.io), [Ollama](https://ollama.com), [Pieces for Developers](https://pieces.app), [Screenpipe](https://screenpipe.com), [Tabnine](https://www.tabnine.com), [Windsurf](https://windsurf.com), [Witsy](https://witsyai.com).

**Web-only (with installable PWA)** — [Aleph Alpha](https://aleph-alpha.com), [Bardeen](https://www.bardeen.ai), [Browse AI](https://www.browse.ai), [Fathom](https://fathom.video), [Fireflies.ai](https://fireflies.ai), [Gemini Desktop](https://gemini.google.com), [Hugging Chat](https://huggingface.co/chat), [LibreChat](https://www.librechat.ai), [Lindy AI](https://www.lindy.ai), [Make](https://www.make.com), [Mistral Le Chat](https://chat.mistral.ai), [OpenRouter](https://openrouter.ai), [Read.ai](https://read.ai), [Relay.app](https://www.relay.app), [Roam Research](https://roamresearch.com), [Tactiq](https://tactiq.io), [Zapier](https://zapier.com/ai).

## How to use this list

If you know what you want, jump straight to a category. If you don't, the [tools by use case](#tools-by-use-case) and [tools by platform](#tools-by-platform) cross-references are the fastest way to narrow down. Local-first and privacy-conscious readers should start at [open source / self-hosted](#open-source--self-hosted) and [privacy-first / EU-hosted](#privacy-first--eu-hosted). Developers should start at [code-focused assistants](#code-focused-assistants). Knowledge workers should start at [floating bar / hotkey assistants](#floating-bar--hotkey-assistants), [note-taking + memory](#note-taking--memory), and [meeting + transcription](#meeting--transcription).

## Inclusion criteria

To keep this list useful we apply the following bar:

1. **Public v1 has shipped.** Closed betas, waitlist-only, and "join the early access" landing pages are excluded.
2. **Active development in the past 12 months.** Either visible releases, public changelogs, hiring signals, or first-party documentation updates.
3. **Working homepage** with at least screenshots and clear install instructions for the platforms claimed.
4. **Primarily a desktop tool**, not a Chrome extension. Browser-integrated AIs are listed only when they're effectively the browser or a major built-in feature.
5. **Not a pure backend service or library.** Frameworks, model APIs, and prompt orchestration libraries (e.g. LangChain, LlamaIndex) live in different lists.
6. **Neutral, factual description.** One sentence describing what it does, no marketing adjectives.

## Notable absences

Things you might expect to find here but won't, and why:

- **Apple Intelligence (as a standalone entry beyond its Spotlight/Screen-aware mentions)** — Apple Intelligence is system-level OS functionality from a first-party platform vendor rather than a third-party assistant. We mention it where it directly competes with this list's categories.
- **Microsoft Copilot (as a standalone entry beyond Edge/Vision mentions)** — Same reasoning: it's a Windows system feature. See [Microsoft Copilot Vision](https://www.microsoft.com/copilot) and [Microsoft Copilot in Edge](https://www.microsoft.com/edge) for the surfaces relevant to this list.
- **Siri, Alexa, Google Assistant** — Voice assistants from platform vendors live in a different category (smart-speaker / mobile assistants), not desktop AI.
- **Pure prompt libraries / frameworks** — LangChain, LlamaIndex, Haystack and similar are developer libraries; see awesome-llm-frameworks for those.
- **Discontinued projects** — Examples include the original Codeium-branded JetBrains plugin (succeeded by Windsurf), Bing Chat (rebranded as Copilot), and PrivateGPT (community-archived). Where a successor exists we link the successor.

## Contributing

Contributions welcome. Please read [contributing guidelines](CONTRIBUTING.md) before submitting a pull request.

To add a product:

1. Confirm it fits an existing category and meets the [inclusion criteria](#inclusion-criteria).
2. Format the entry exactly like the others: `- **[Name](url)** badges — One neutral sentence.`
3. Place it alphabetically within the open-source or commercial group of its primary category.
4. If it deserves cross-listing (e.g. a code-focused tool that's also EU-hosted), add it to both, but keep its primary listing canonical.
5. Update the relevant "Tools by ..." cross-reference sections if applicable.
6. Verify the homepage loads and the product is actively maintained; bump the "Last verified" date in your PR description.

## Related projects

- [AI Tool Selector](https://github.com/mihaiwillberich/ai-tool-selector) — answer 6 questions, get a ranked desktop-AI recommendation (library + CLI + web demo).
- [Jarvis Public Prompts](https://github.com/mihaiwillberich/jarvis-public-prompts) — 100+ battle-tested prompts for desktop AI assistants.

## License

[CC0 1.0 Universal](LICENSE) — public domain dedication. Use this list freely.
