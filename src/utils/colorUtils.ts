export const getTopicColor = (sentimentScore: number): string => {
  if (sentimentScore > 60) return '#2ecc71'; // green
  if (sentimentScore < 40) return '#e74c3c'; // red
  return '#95a5a6'; // grey
};
