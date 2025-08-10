export const getTopicSize = (volume: number, maxVolume: number): number => {
  // Create 6 different size brackets with more dramatic differences
  const sizeBrackets = [16, 24, 32, 42, 56, 72]; // Increased size range
  const ratio = volume / maxVolume;
  const bracketIndex = Math.floor(ratio * 6);
  return sizeBrackets[Math.min(bracketIndex, 5)];
};
