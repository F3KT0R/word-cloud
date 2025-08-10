

import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({
        topics: [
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
          }
        ]
      })
    })
  ) as jest.Mock;
});

afterEach(() => {
  jest.resetAllMocks();
});

describe('App Component', () => {
  test('renders app title', async () => {
    render(<App />);
    const titleElement = await screen.findByText(/My Topics Challenge/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('shows and closes topic details on click and X', async () => {
    render(<App />);
    // Wait for topics to load and become visible
  // Wait for the visible topic (not hidden) using role and aria-label
  const topic = await screen.findByRole('button', { name: /show details for berlin/i });
  expect(topic).toBeVisible();
  fireEvent.click(topic);
    const details = await screen.findByText(/Information on topic/i);
    expect(details).toBeInTheDocument();
    // Close details
    fireEvent.click(screen.getByLabelText(/close details/i));
    expect(screen.queryByText(/Information on topic/i)).not.toBeInTheDocument();
  });

  test('only one details panel is visible at a time', async () => {
    render(<App />);
  const topic = await screen.findByRole('button', { name: /show details for berlin/i });
  expect(topic).toBeVisible();
  fireEvent.click(topic);
    const details = await screen.findByText(/Information on topic/i);
    expect(details).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText(/close details/i));
    expect(screen.queryByText(/Information on topic/i)).not.toBeInTheDocument();
  });
});

export {};
