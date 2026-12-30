import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import App from './App';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('App component', () => {
  it('renders a successful response from the documented odds resource', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [{ mock: 'record' }],
      }),
    );

    render(<App />);

    expect(await screen.findByText('Odd/even market records returned by Sportmicro.')).toBeInTheDocument();
    expect(document.querySelector('pre')?.textContent).toContain('"mock": "record"');
    expect(fetch).toHaveBeenCalledWith('https://basketball.sportmicro.com/odds/odd-even');
  });

  it('explains when the upstream request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));

    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Odds are unavailable: Sportmicro request failed (HTTP 503).',
    );
  });
});
