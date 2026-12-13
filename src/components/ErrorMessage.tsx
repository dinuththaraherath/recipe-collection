export default function ErrorMessage({ message }: { message: string }) {
  return <p role="alert" style={{ color: 'crimson', padding: '1rem', background: '#ffe6e6', borderRadius: '4px' }}>⚠ {message}</p>;
}