import React, { useEffect, useState, useRef } from 'react';
import { Topic } from '../../types/Topic';
import {
  getTopicColor,
  getTopicSize,
  placeWordsNonOverlapping,
  WordRect,
} from '../../utils';
import './WordCloud.css';

interface WordCloudProps {
  topics: Topic[];
  onTopicClick: (topic: Topic) => void;
}

interface Position {
  top: number;
  left: number;
}

export const WordCloud: React.FC<WordCloudProps> = ({
  topics,
  onTopicClick,
}) => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [measured, setMeasured] = useState(false);
  const maxVolume = Math.max(...topics.map((topic: Topic) => topic.volume));
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    setMeasured(false);
    setPositions([]);
  }, [topics]);

  useEffect(() => {
    if (measured || topics.length === 0) return;
    let allMeasured = true;
    const sizes: WordRect[] = topics.map((topic: Topic, i: number) => {
      const el = wordRefs.current[i];
      if (!el) allMeasured = false;
      return {
        width: el ? el.offsetWidth : 0,
        height: el ? el.offsetHeight : 0,
        label: topic.label,
      };
    });
    if (!allMeasured) return;

    const cloudW = 1000,
      cloudH = 400,
      pad = 12;
    const newPositions = placeWordsNonOverlapping(sizes, cloudW, cloudH, pad);
    setPositions(newPositions);
    setMeasured(true);
  }, [measured, topics]);

  return (
    <div
      className='word-cloud'
      style={{ width: '1000px', height: '400px', position: 'relative' }}
    >
      {!measured &&
        topics.map((topic: Topic, i: number) => (
          <span
            key={topic.id}
            ref={(el) => (wordRefs.current[i] = el)}
            className='topic'
            style={{
              fontSize: `${getTopicSize(topic.volume, maxVolume)}px`,
              color: getTopicColor(topic.sentimentScore),
              visibility: 'hidden',
              position: 'absolute',
              left: 0,
              top: 0,
            }}
          >
            {topic.label}
          </span>
        ))}
      {measured &&
        topics.map((topic: Topic, i: number) => (
          <span
            key={topic.id}
            className='topic'
            role='button'
            aria-label={`Show details for ${topic.label}`}
            tabIndex={0}
            onClick={() => onTopicClick(topic)}
            onKeyPress={e => {
              if (e.key === 'Enter' || e.key === ' ') onTopicClick(topic);
            }}
            style={{
              fontSize: `${getTopicSize(topic.volume, maxVolume)}px`,
              color: getTopicColor(topic.sentimentScore),
              top: `${positions[i]?.top}%`,
              left: `${positions[i]?.left}%`,
              transform: 'translate(-50%, -50%)',
              position: 'absolute',
              zIndex: topics.length - i,
              cursor: 'pointer',
            }}
          >
            {topic.label}
          </span>
        ))}
    </div>
  );
};
