export default function LoadingSpinner({ label = 'Loading…' }: { label?: string }) {
  return <p role="status" aria-live="polite" style={{ padding: '2rem', textAlign: 'center' }}>{label}</p>;
}