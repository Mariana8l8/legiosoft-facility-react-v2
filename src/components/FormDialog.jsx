import { useEffect, useState } from 'react';
import Button from './Button.jsx';
import Modal from './Modal.jsx';
import { BedIcon, BookIcon, DoorIcon } from './Icons.jsx';

export default function FormDialog({ mode, type, value = '', onCancel, onSubmit }) {
  const [name, setName] = useState(value);
  const isRoom = type === 'room';
  const isEdit = mode === 'edit';

  useEffect(() => {
    setName(value);
  }, [value]);

  function handleSubmit(event) {
    event.preventDefault();
    const nextName = name.trim();
    if (!nextName) return;
    onSubmit(nextName);
  }

  const title = `${isEdit ? 'Edit' : 'Add'} ${isRoom ? 'room' : 'bed'}`;
  const label = `${isRoom ? 'Room' : 'Bed'} Name`;
  const placeholder = isRoom ? 'e.g. Room № 1' : 'e.g. Bed 1';
  const FieldIcon = isRoom ? DoorIcon : BedIcon;

  return (
    <Modal
      title={title}
      subtitle={isEdit ? '' : `Fill in the required information to create a new ${isRoom ? 'room' : 'bed'}.`}
      icon={<BookIcon />}
      onClose={onCancel}
      size={isEdit ? 'edit' : 'add'}
      footer={
        <>
          <Button onClick={onCancel}>Cancel</Button>
          <Button variant="primary" type="submit" form="name-form" disabled={!name.trim()}>
            {isEdit ? 'Save' : 'Add'}
          </Button>
        </>
      }
    >
      <form id="name-form" className="name-form" onSubmit={handleSubmit}>
        <label htmlFor="name-input">{label}</label>
        <div className="field">
          <FieldIcon />
          <input
            id="name-input"
            value={name}
            autoFocus
            onChange={(event) => setName(event.target.value)}
            placeholder={placeholder}
          />
        </div>
      </form>
    </Modal>
  );
}
