import Button from './Button.jsx';
import Modal from './Modal.jsx';

export default function ConfirmDialog({ title, text, onCancel, onConfirm }) {
  return (
    <Modal
      title={title}
      onClose={onCancel}
      size="confirm"
      footer={
        <>
          <Button onClick={onCancel}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Delete</Button>
        </>
      }
    >
      <p className="confirm-note">{text}</p>
    </Modal>
  );
}
