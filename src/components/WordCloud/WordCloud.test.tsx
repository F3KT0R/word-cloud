
import { render, screen, fireEvent } from '@testing-library/react';
import { WordCloud } from './WordCloud';
import { Topic } from '../../types/Topic';

const mockTopics: Topic[] = [
  {
    id: '1',
    label: 'Berlin',
    volume: 100,
    type: 'topic',
    sentimentScore: 65,
    sentiment: { positive: 10, neutral: 5, negative: 0 },
    burst: 0,
    pageType: {},
    queries: []
  },
  {
    id: '2',
    label: 'Hammered',
    volume: 50,
    type: 'topic',
    sentimentScore: 20,
    sentiment: { positive: 0, neutral: 10, negative: 5 },
    burst: 0,
    pageType: {},
    queries: []
  }
];

describe('WordCloud Component', () => {
  test('renders all topics with correct text', () => {
    render(<WordCloud topics={mockTopics} onTopicClick={() => {}} />);
    expect(screen.getByText('Berlin')).toBeInTheDocument();
    expect(screen.getByText('Hammered')).toBeInTheDocument();
  });

  test('calls onTopicClick when a topic is clicked', () => {
    const mockClick = jest.fn();
    render(<WordCloud topics={mockTopics} onTopicClick={mockClick} />);
    fireEvent.click(screen.getByText('Berlin'));
    expect(mockClick).toHaveBeenCalledWith(mockTopics[0]);
  });

  test('topics have correct color and font size', () => {
    render(<WordCloud topics={mockTopics} onTopicClick={() => {}} />);
    const berlin = screen.getByText('Berlin');
    const hammered = screen.getByText('Hammered');
    expect(berlin).toHaveStyle('color: #2ecc71'); // green
    expect(hammered).toHaveStyle('color: #e74c3c'); // red
    expect(berlin.style.fontSize).not.toBe(hammered.style.fontSize);
  });

  test('topics do not overlap (positions are unique)', async () => {
    render(<WordCloud topics={mockTopics} onTopicClick={() => {}} />);
    // Wait for measured render
    const spans = await screen.findAllByText(/Berlin|Hammered/);
    const positions = spans.map(span => span.style.top + span.style.left);
    expect(new Set(positions).size).toBe(positions.length);
  });
});

export {};
