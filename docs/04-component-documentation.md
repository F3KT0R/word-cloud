# Component Documentation

## WordCloud Component

### Purpose
Main container component that renders the interactive word cloud visualization.

### Props
```typescript
interface WordCloudProps {
  topics: Topic[];
  onTopicClick?: (topic: Topic) => void;
}
```

### Responsibilities
- Layout calculation for topic positioning
- Size distribution calculation
- Event handling for interactions
- Responsive layout management

## TopicBubble Component

### Purpose
Renders individual topic items within the word cloud.

### Props
```typescript
interface TopicBubbleProps {
  topic: Topic;
  size: number;
  onClick?: (topic: Topic) => void;
}
```

### Responsibilities
- Rendering topic text
- Applying correct size and color
- Handling click events
- Applying hover effects

## TopicDetails Component

### Purpose
Displays detailed information about a selected topic.

### Props
```typescript
interface TopicDetailsProps {
  topic: Topic;
  onClose: () => void;
  isVisible: boolean;
}
```

### Responsibilities
- Displaying topic metadata
- Sentiment breakdown visualization
- Volume statistics
- Modal/popup behavior

## Custom Hooks

### useTopicSizing
Calculates size distributions for topics based on volume.

```typescript
const useTopicSizing = (topics: Topic[]): {
  getSizeForTopic: (topic: Topic) => number;
}
```

## Utility Functions

### colorUtils
```typescript
const getTopicColor = (sentimentScore: number): string
```
Returns the appropriate color based on sentiment score.

### sizeUtils
```typescript
const calculateSizeClass = (volume: number, maxVolume: number): number
```
Determines the size class (1-6) for a topic based on its volume.
