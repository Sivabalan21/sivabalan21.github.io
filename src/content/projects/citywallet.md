---
title: CityWallet
short: CityWallet
kind: "Applied AI · Full-stack product"
highlight: "An AI agent that finds real, current deals nearby"
summary: A city wallet where customers find nearby merchant offers ranked by an AI agent, save them and redeem them with QR codes, while merchants publish offers and scan redemptions.
context: Full-stack product build
start: "2026-04"
end: "2026-04"
period: Apr 2026
stack: [React, Node.js, Express, Supabase, Postgres, Redis, Groq, Llama, Stripe, Google Maps]
results:
  - AI agent on Llama 3.3 70B that keeps only offers with a real price, discount or promotion
  - QR redemption flow for customers and merchants, with Stripe subscriptions
  - 16 API routes that run on Express or as serverless functions
links:
  - { label: "GitHub", href: "https://github.com/Sivabalan21/citywallet" }
order: 7
---

## Problem

Deals in a city are scattered across shop windows, review sites and social posts, and most "offers" a search finds are not real deals at all. Customers want what is worth going to right now, and small merchants need a simple way to publish offers and check redemptions.

## What I built

**AI-ranked offers.** Pick a spot on the map, and an agent on **Groq (Llama 3.3 70B)** reads venue data from Google Places and Yelp plus current web results from Tavily. It keeps **only offers with a specific price, discount or promotion**, and is told to skip venues without a real deal rather than invent one. It copies merchant names and addresses exactly, and ranks the offers for the current time, weather, day and the user's interests, budget and favourite brands. Results are cached per map area in Redis for 30 minutes.

**Community offers.** Users photograph a deal in a shop window, and a vision model (**Llama 4 Scout**) reads the offer from the image and shares it with others.

**Save and redeem.** Saving an offer creates a QR code valid for 24 hours. The merchant scans it with the phone camera to redeem it, once per offer per day.

**For merchants.** Create, pause and delete offers, scan redemptions, and see a dashboard of offers and redemption counts. Customers and merchants each have a Pro plan through Stripe Checkout, with plan status and invoices in the app.

**Architecture.** A React app (Vite, React Query, Zustand, Google Maps) over 16 API routes. The same handlers run as serverless functions on Netlify or Vercel, or behind an Express server. Supabase provides Postgres and authentication, and Upstash Redis provides the cache.
