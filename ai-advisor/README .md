# React Native Product Search App 

## How to run on Expo Snack

- Google API Setup – Enable Generative Language API in Google Cloud and create an API key (kept server-side only).

- Create Proxy – Deploy a serverless function (e.g., Vercel) that accepts { text, model } and calls Gemini’s embed endpoint with your API key.

- Secure Keys – Store the key as an environment variable (GOOGLE_API_KEY) on Vercel.

- Get Proxy URL – Example: https://your-proxy.vercel.app/api/embed (this is the only URL exposed to the client).

- Configure App – Add the proxy URL in app.config.js extras along with text-embedding-004 a as the model.

- Run – Open on Snack or Expo Go. Hard reload after config changes.

- Debugging – If no results, test the proxy manually with { text: "hello", model:      "text-embedding-004" }.



####  In short, I created the link by deploying a Vercel serverless function that calls Gemini’s Embedding API using my API key, then used the generated public proxy URL in the Expo app.


##  Project Overview

This React Native app enables AI-powered product discovery with semantic search. It uses Google Generative Language embeddings (text-embedding-004) through a secure proxy API, ensuring that API keys never touch the client side. Users can type queries, and the system returns the most relevant products in real time.



##  Architecture Overview

```
┌─────────────────┐      ┌───────────────────────┐     ┌──────────────────┐
│   User Input    │      │  Embedding Proxy API  │     │  Results Display │
│                 │      │       (Vercel)        │     │                  │
│ • Search Query  │───▶ │ • Calls Google Gemini │───▶ │ • Product Cards  │
│ • Filters       │      │ • Returns Embeddings  │     │ • Recommendations│
└─────────────────┘      └───────────────────────┘     └──────────────────┘
         │                           │                         │
         ▼                           ▼                         ▼
┌─────────────────┐       ┌─────────────────┐       ┌──────────────────┐
│  UI Components  │       │  Search Engine  │       │  DATA LAYER      │
│ • SearchBar     │       │ • Cosine Sim    │       │ • Product Catalog│
│ • ProductCard   │       │ • Ranking       │       │ • In-memory Cache│
└─────────────────┘       └─────────────────┘       └──────────────────┘

```

##  Workflow Diagram
```
User Flow:
┌─────────────┐
│   START     │
└─────┬───────┘
      ▼
┌─────────────┐
│ HomeScreen  │
│ with search │
└─────┬───────┘
      ▼
┌─────────────┐
│ User enters │
│ query       │
└─────┬───────┘
      ▼
┌─────────────┐
│ Proxy calls │
│ Google API  │
└─────┬───────┘
      ▼
┌─────────────┐
│ Cosine sim  │
│ + ranking   │
└─────┬───────┘
      ▼
┌─────────────┐
│ Results     │
│ displayed   │
└─────────────┘
```

##  File Structure & Responsibilities

```

myproject/
├── App.js                      # Main app entry point
├── app.config.js               # Expo configuration (extras include EMBED_API_URL)
├── src/
│  ├── components/
│  │  ├── ProductCard.js        # Product display component
│  │  └── SearchBar.js          # Search input component
│  ├── config/
│  │  └── aiConfig.js           # Reads extras and exposes AI_CONFIG
│  ├── screens/
│  │  ├── HomeScreen.js         # Main app screen
│  │  └── ProductListScreen.js  # (optional) full list screen
│  └── utils/
│     └── searchEngine.js       # Embedding + similarity search (via proxy URL)
├── data/
│  └── productCatalog.json      # Product database
└── assets/
   └── icon.png                 # App icon


```


##  Core Components Breakdown

- App.js → App container and navigation setup

- HomeScreen.js → Main UI with search + results

- SearchBar.js → Input field, triggers search

- ProductCard.js → Displays product details

- searchEngine.js → Embedding fetch + similarity scoring

- aiConfig.js → Loads proxy URL and embedding model

##  Data Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌────────────────────────┐
│  User Query │───▶│  Search Bar  │───▶ │ searchEngine (proxy)   │
└─────────────┘     └─────────────┘     └────────────────────────┘
                                      │
                                      ▼
                            ┌──────────────────────┐
                            │ Google Embeddings    │
                            │ via Proxy (Gemini)   │
                            └──────────────────────┘

```




##  Performance Optimization

### Caching Strategy
 
 - Embedding cache (in‑memory, text → vector)
 - Product embeddings cached per session

### Search Optimization
- Cosine similarity + simple lexical boost
- Small, static catalog for fast scoring

##  Testing & Environments

### Development
- Local: set `EXPO_PUBLIC_EMBED_API_URL` in `.env` and start with Expo

### Production
- Keep proxy URL stable and secure keys on the proxy platform

##  Deployment & Distribution

### Snack / Expo Go
- Ensure app.config.js contains:
- extra.EMBED_API_URL → proxy endpoint
- extra.GOOGLE_EMBEDDING_MODEL → default: text-embedding-004
- Reload Snack or Expo Go after config updates

##  Future Enhancements

- LLM-powered reranking for more accurate results
- Support for multiple languages and accessibility features
- Dark mode for better UX
- Analytics-driven relevance tuning

---
## Details

- Created by  - Harsh kahate 
- Mail ID     - harshkahate25@gmail.com 

---




