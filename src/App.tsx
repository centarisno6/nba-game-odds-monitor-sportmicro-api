import { useEffect, useState } from 'react';

type OddsPayload = unknown[];

const App = () => {
  const [odds, setOdds] = useState<OddsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOdds = async () => {
      try {
        const response = await fetch('https://basketball.sportmicro.com/odds/odd-even');
        if (!response.ok) {
          throw new Error(`Sportmicro request failed (HTTP ${response.status}).`);
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Sportmicro returned an unexpected response format.');
        }
        setOdds(data);
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : 'Unable to load odds.');
      } finally {
        setLoading(false);
      }
    };

    void fetchOdds();
  }, []);

  if (loading) return <main><p role="status">Loading odds…</p></main>;
  if (error) return <main><p role="alert">Odds are unavailable: {error}</p></main>;
  if (!odds?.length) return <main><h1>Basketball odds</h1><p>No odd/even market data is available.</p></main>;

  return (
    <main>
      <h1>Basketball odds</h1>
      <p>Odd/even market records returned by Sportmicro.</p>
      <pre>{JSON.stringify(odds, null, 2)}</pre>
    </main>
  );
};

export default App;
