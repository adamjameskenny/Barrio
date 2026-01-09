# Barrio - App Design & Implementation Plan

This document outlines the core design and technical specifications for the "Barrio" Spanish learning app.

## 1. 3-Tier Difficulty System

The difficulty system scales the interaction complexity, NPC speech speed, and required user vocabulary.

### Level 1: Beginner (El Turista)
**Goal:** Basic functional survival.

**NPC Behavior:**
- Speaks slowly and clearly.
- Uses simple vocabulary (high-frequency words).
- Wait time is infinite; user can ask to repeat endlessly.
- Visual cues (text bubbles) accompany speech.

**Scenario Complexity:** Linear tasks (e.g., "Order a coffee").
**Success Metric:** Conveying the keyword (e.g., "cafe").

### Level 2: Intermediate (El Residente)
**Goal:** Conversation and connection.

**NPC Behavior:**
- Normal conversation speed.
- Uses compound sentences and past/future tenses.
- Limited visual cues (text only on request).
- NPC may ask clarifying questions if user is unclear.

**Scenario Complexity:** Multi-step tasks with variables (e.g., "Buy a ticket to Toledo, but for next Tuesday, not today").
**Success Metric:** Grammatically correct sentences and achieving the specific sub-goal.

### Level 3: Advanced (El Local)
**Goal:** Fluency and nuance.

**NPC Behavior:**
- Fast, natural speed with elisions (e.g., "pa' alla" instead of "para alla").
- Uses slang, idioms, and colloquialisms.
- Background noise/distractions are active.
- No visual cues during conversation.

**Scenario Complexity:** Abstract or conflict-driven scenarios (e.g., "Negotiate a lower price for a souvenir" or "Explain to the police why you lost your passport").
**Success Metric:** Cultural appropriateness and idiomatic usage.

---

## 2. Scenario Engine Schema

```json
{
  "scenario_id": "sc_001_buy_ticket",
  "difficulty_level": "intermediate",
  "title": "A Trip to Toledo",
  "location": "Bus Station",
  "npc": {
    "id": "npc_ticket_seller",
    "name": "Maria",
    "role": "Ticket Seller",
    "personality_traits": ["efficient", "slightly impatient", "formal"],
    "voice_id": "es-ES-Neural2-B",
    "avatar_url": "assets/npcs/maria_ticket.png"
  },
  "user_goal": {
    "description": "Buy a bus ticket to Toledo for next Tuesday.",
    "success_condition": "user_possession_ticket == true AND ticket_date == 'next_tuesday'",
    "clean_fail_condition": "user_leaves_without_ticket OR user_buys_wrong_date"
  },
  "context_state": {
    "ticket_price": 15,
    "available_seats": ["12A", "12B"],
    "next_bus_time": "10:30 AM"
  },
  "vocabulary_requirements": {
    "required": [
      { "word": "billete", "alternatives": ["ticket", "boleto"] },
      { "word": "Toledo", "alternatives": [] },
      { "word": "martes", "alternatives": [] }
    ],
    "bonus": ["ventana", "pasillo", "ida y vuelta"]
  },
  "dialogue_guidelines": {
    "system_prompt_additions": "You are a busy ticket seller. If the user speaks too slowly, tap your fingers. If they ask for a discount, refuse politely but firmly."
  }
}
```

---

## 3. Tech Stack Definition

### Frontend
- **Framework:** React Native (Expo)
- **Language:** TypeScript
- **State Management:** Zustand
- **UI Library:** React Native Paper

### Backend / Infrastructure
- **Database & Auth:** Supabase
  - Auth: Manage user accounts and profiles
  - Database (PostgreSQL): Store user progress, vocabulary unlocked, and unlocked scenarios
  - Edge Functions: Host logic for validating scenario completion

### AI & Senses
- **Speech-to-Text (STT):** Deepgram Nova-2 (Spanish accuracy)
- **Text-to-Speech (TTS):** ElevenLabs or OpenAI TTS
- **LLM (Brain):** OpenAI GPT-4o

---

## 4. Documentation Links

- **Deepgram API Docs:** https://developers.deepgram.com
  - Real-time Streaming API for immediate feedback loop
- **Supabase Auth Docs:** https://supabase.com/docs/guides/auth
  - Social Logins, RLS (Row Level Security), User Management

---

## 5. Smooth AI & Translation Features

### Smooth AI Enhancements

| Feature | Description |
|---------|-------------|
| **Voice Activity Detection (VAD)** | Implement "interruptibility". If the user starts speaking while the NPC is talking, the NPC listens immediately (stops audio playback). |
| **Latency Masking (Fillers)** | While the LLM generates a response, play immediate "filler" audio clips (e.g., "Hmm... let me see...", "Pues...", "A ver..."). |
| **Streaming Responses** | Display text character-by-character as it is generated/spoken to reduce perceived wait time. |
| **Emotion-Adaptive TTS** | Tag NPC responses with emotions (e.g., [happy], [impatient]) to trigger different TTS styles. |

### English Translation & Support

| Feature | Description |
|---------|-------------|
| **Tap-to-Translate** | Tapping any NPC speech bubble toggles a floating English translation overlay. Subtle underline or "translate" icon on bubbles. |
| **Contextual Dictionary** | Long-press a specific word to see its definition in this specific context (e.g., "banco" as "bank" vs "bench"). |
| **Post-Scenario Breakdown** | After the conversation, show a transcript with side-by-side English translations and highlighted "Missed Opportunities" or "Grammar Fixes". |

---

## Implementation Status

### Completed (Sprint 1-3)
- [x] Project initialization with Expo + TypeScript
- [x] 3-tier difficulty system types
- [x] Supabase auth scaffolding
- [x] Deepgram Voice-to-Text integration
- [x] VoiceInput component
- [x] OpenAI GPT-4o LLM integration
- [x] Text-to-Speech service (ElevenLabs + Expo Speech)
- [x] Conversation store with Zustand
- [x] ScenarioScreen with chat UI

### Next Up (Sprint 4+)
- [ ] Tap-to-Translate feature
- [ ] Streaming responses (character-by-character)
- [ ] Latency masking with filler audio
- [ ] Voice Activity Detection (interruptibility)
- [ ] Contextual dictionary (long-press words)
- [ ] Post-scenario breakdown screen
- [ ] Emotion-adaptive TTS
- [ ] Multiple scenarios
- [ ] Supabase database schema & sync
