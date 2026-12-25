export default function Status({ error }) {
  return <p className={`card text-center ${error ? 'text-red-600' : 'animate-pulse'}`}>{error || 'Loading…'}</p>;
}
