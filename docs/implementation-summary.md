# Project Implementation & Features

## Overview
This project is a React + TypeScript word cloud app that visualizes topics from a JSON file. Each topic is sized by popularity and colored by sentiment. Clicking a topic shows its metadata in a details panel, which can be closed with an X button.

## Key Features
- **Word Cloud Layout:**
  - All topics are randomly scattered in a fixed area, with no overlaps (using a reusable utility).
  - Font size is proportional to topic volume (popularity).
  - Color is green for positive, red for negative, grey for neutral sentiment.
  - No topic is visually prioritized as a "main" word.
- **Interactivity:**
  - Clicking a word opens a details panel with total and sentiment breakdown.
  - The details panel can be closed with an X button.
- **Styling:**
  - Modern, minimal, and playful look using custom CSS.
  - Responsive, with details panel on the right.
- **Architecture:**
  - All word placement logic is extracted to `src/utils/wordCloudLayout.ts` for reuse.
  - Components: `WordCloud`, `TopicDetails`, `App`.
  - Custom hook for topic loading.
- **Testing:**
  - Unit and integration tests for all components and utilities.
  - Test coverage for word placement, color, size, interactivity, and closing details.

## How It Works
- Topics are loaded from `public/topics.json`.
- The `WordCloud` component measures each word, then uses the utility to place them non-overlapping.
- Clicking a word sets the selected topic in state, showing the `TopicDetails` panel.
- The X button in the panel clears the selection, hiding the panel.

## Extensibility
- The word placement utility can be reused for any non-overlapping scatter layout.
- The details panel can be extended for more metadata or actions.

## Files of Interest
- `src/components/WordCloud/WordCloud.tsx` — main visualization
- `src/components/TopicDetails/TopicDetails.tsx` — details panel
- `src/utils/wordCloudLayout.ts` — non-overlapping placement logic
- `src/App.tsx` — app state and layout

---

# Testing Scenarios

## WordCloud
- Renders all topics with correct font size and color
- No topics overlap (placement utility tested)
- Clicking a topic calls the click handler

## TopicDetails
- Renders correct metadata for selected topic
- X button closes the panel

## App Integration
- Clicking a word opens details, X closes it
- Only one details panel is visible at a time

## Utility
- `placeWordsNonOverlapping` returns non-overlapping positions for any set of word rects

---

# Example Test Cases

See the test files for full coverage of these scenarios.
