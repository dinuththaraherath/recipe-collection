export default function LoadingSpinner({ label = 'Loading…' }: { label?: string }) {
  return <p role="status" aria-live="polite" className="loading-spinner">{label}</p>;
}