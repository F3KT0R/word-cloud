import React, { useState } from 'react';
import { WordCloud } from './components/WordCloud/WordCloud';
import { TopicDetails } from './components/TopicDetails/TopicDetails';
import { Topic } from './types/Topic';
import './App.css';
import { useTopics } from './hooks/useTopics';

const App: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const { topics, loading, error } = useTopics();

  const handleTopicClick = (topic: Topic) => {
    setSelectedTopic(topic);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className='app'>
      <h1>My Topics Challenge</h1>
      <div className='container'>
        <WordCloud topics={topics} onTopicClick={handleTopicClick} />
        <TopicDetails topic={selectedTopic} onClose={() => setSelectedTopic(null)} />
      </div>
    </div>
  );
};

export default App;
