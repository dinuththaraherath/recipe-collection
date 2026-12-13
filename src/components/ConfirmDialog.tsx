interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }: Props) {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div role="dialog" aria-modal="true" style={{ background: 'white', padding: '2rem', borderRadius: '8px', maxWidth: '400px' }}>
        <h2 style={{ marginTop: 0 }}>{title}</h2>
        <p>{message}</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button onClick={onCancel} style={{ padding: '0.5rem 1rem' }}>Cancel</button>
          <button onClick={onConfirm} style={{ padding: '0.5rem 1rem', background: 'crimson', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Confirm</button>
        </div>
      </div>
    </div>
  );
}