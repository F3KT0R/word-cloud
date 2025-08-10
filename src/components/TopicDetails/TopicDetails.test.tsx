
import { render, screen, fireEvent } from '@testing-library/react';
import { TopicDetails } from './TopicDetails';

const mockTopic = {
  id: '1',
  label: 'Test Topic',
  sentimentScore: 75,
  volume: 100,
  burst: 5,
  type: 'article',
  queries: ['test query'],
  pageType: { video: 2 },
  sentiment: { positive: 60, neutral: 30, negative: 10 },
};

describe('TopicDetails', () => {
  test('renders topic details correctly', () => {
    render(<TopicDetails topic={mockTopic} />);
    expect(screen.getByText(/Test Topic/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Mentions: 100/i)).toBeInTheDocument();
    expect(screen.getByText(/Positive Mentions: 60/i)).toBeInTheDocument();
    expect(screen.getByText(/Neutral Mentions: 30/i)).toBeInTheDocument();
    expect(screen.getByText(/Negative Mentions: 10/i)).toBeInTheDocument();
  });

  test('does not render when no topic is provided', () => {
    render(<TopicDetails topic={null} />);
    expect(screen.queryByText(/Test Topic/i)).not.toBeInTheDocument();
  });

  test('calls onClose when X is clicked', () => {
    const onClose = jest.fn();
    render(<TopicDetails topic={mockTopic} onClose={onClose} />);
    const closeBtn = screen.getByLabelText(/close details/i);
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalled();
  });
});
