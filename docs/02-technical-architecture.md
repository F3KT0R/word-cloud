# Technical Architecture

## Technology Stack
- React 18+ with TypeScript
- SCSS Modules for styling
- Jest and React Testing Library for testing

## Project Structure
```
word-cloud/
├── src/
│   ├── components/
│   │   ├── WordCloud/           # Main word cloud component
│   │   ├── TopicBubble/        # Individual topic component
│   │   └── TopicDetails/       # Metadata popup/modal component
│   ├── hooks/
│   │   └── useTopicSizing.ts   # Custom hook for size calculations
│   ├── types/
│   │   └── topics.ts           # TypeScript interfaces
│   ├── styles/
│   │   ├── _variables.scss     # SCSS variables
│   │   ├── _mixins.scss        # SCSS mixins
│   │   └── main.scss           # Global styles
│   ├── utils/
│   │   ├── colorUtils.ts       # Color calculation helpers
│   │   └── sizeUtils.ts        # Size calculation helpers
│   ├── services/
│   │   └── topicService.ts     # Data fetching/processing
│   └── App.tsx                 # Root component
├── public/
│   └── topics.json            # Data file
└── package.json              # Dependencies
```

## Key Components

### WordCloud Component
- Main container component
- Handles layout and positioning of topics
- Manages overall state and interactions

### TopicBubble Component
- Individual topic representation
- Handles individual styling based on volume and sentiment
- Manages click interactions

### TopicDetails Component
- Displays detailed topic information
- Shows sentiment breakdown and statistics
- Modal/popup implementation

## State Management
Using React Context for global state management as the application's data requirements are relatively simple and don't warrant a more complex solution like Redux.

## Styling Strategy
- SCSS Modules for component-scoped styling
- Global variables and mixins for consistency
- Responsive design using modern CSS features (Grid/Flexbox)
- Browser prefixing for maximum compatibility

## Performance Considerations
- Optimized rendering using React.memo where appropriate
- Efficient layout calculations
- Proper handling of large datasets
- Smooth animations and transitions
