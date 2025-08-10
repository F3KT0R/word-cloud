import { Topic } from '../types/Topic';

export const fetchTopics = async (): Promise<Topic[]> => {
  try {
    // Using the relative path to the topics.json file
    const response = await fetch('../../../topics.json');
    if (!response.ok) {
      throw new Error('Failed to fetch topics');
    }
    const data = await response.json();
    return data.topics;
  } catch (error) {
    console.error('Error fetching topics:', error);
    throw error; // Propagate the error to be handled by the component
  }
};
