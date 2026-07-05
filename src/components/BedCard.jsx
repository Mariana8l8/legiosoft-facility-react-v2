import { useEffect, useRef, useState } from 'react';
import { BedIcon, DotsIcon } from './Icons.jsx';
import { statusLabels } from '../data.js';
import residentAvatar from '../assets/resident-avatar.jpg';

function StatusPill({ status }) {
  return <span className={`status-pill status-pill--${status}`}>{statusLabels[status]}</span>;
}

function Resident({ resident }) {
  if (!resident) return <span className="dash">-</span>;

  return (
    <div className="resident">
      <img className="resident-avatar" src={residentAvatar} alt="" />
      <div>
        <strong>{resident.name}</strong>
        <span>{resident.meta}</span>
      </div>
    </div>
  );
}

export default function BedCard({ bed, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const isNotInUse = bed.status === 'notInUse';
  const isDeleteDisabled = bed.status === 'occupied' || bed.status === 'reserved';

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  function handleEdit() {
    setMenuOpen(false);
    onEdit();
  }

  function handleDelete() {
    if (isDeleteDisabled) return;
    setMenuOpen(false);
    onDelete();
  }

  return (
    <article className="bed-card">
      <div className="bed-card__top">
        <h3><BedIcon /> {bed.name}</h3>
        <div className="card-menu-wrap" ref={menuRef}>
          <button
            className={`icon-button card-menu-button ${menuOpen ? 'card-menu-button--active' : ''}`}
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Bed actions"
          >
            <DotsIcon />
          </button>
          {menuOpen && (
            <div className="card-menu">
              <button type="button" onClick={handleEdit}>Edit</button>
              <hr />
              <button
                type="button"
                className="danger-text"
                onClick={handleDelete}
                disabled={isDeleteDisabled}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bed-card__body">
        <div>
          <span className="field-label">Status</span>
          <StatusPill status={bed.status} />
        </div>
        <div>
          <span className="field-label">{isNotInUse ? 'Reason' : 'Resident'}</span>
          {isNotInUse ? (
            <p className="reason">{bed.reason || 'Bed frame is damaged and needs repair'}</p>
          ) : (
            <Resident resident={bed.resident} />
          )}
        </div>
      </div>
    </article>
  );
}
