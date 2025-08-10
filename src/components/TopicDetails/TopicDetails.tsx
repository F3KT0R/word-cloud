import React from 'react';
import { Topic } from '../../types/Topic';
import './TopicDetails.css';

interface TopicDetailsProps {
    topic: Topic | null;
    onClose?: () => void;
}

export const TopicDetails: React.FC<TopicDetailsProps> = ({ topic, onClose }) => {
    if (!topic) return null;

    return (
        <div className="topic-details topic-details--with-close">
            {onClose && (
                <button
                    className="topic-details__close"
                    onClick={onClose}
                    aria-label="Close details"
                >
                    ×
                </button>
            )}
            <h3>Information on topic "{topic.label}"</h3>
            <p>Total Mentions: {topic.volume}</p>
            <p>Positive Mentions: {topic.sentiment.positive || 0}</p>
            <p>Neutral Mentions: {topic.sentiment.neutral || 0}</p>
            <p>Negative Mentions: {topic.sentiment.negative || 0}</p>
        </div>
    );
};
