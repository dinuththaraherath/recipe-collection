export default function EmptyState({ message }: { message: string }) {
  return <p style={{ textAlign: 'center', opacity: 0.6, padding: '2rem' }}>{message}</p>;
}