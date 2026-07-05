import Button from './Button.jsx';
import BedCard from './BedCard.jsx';
import { EditIcon, PlusIcon, TrashIcon } from './Icons.jsx';
import { statusLabels } from '../data.js';

function getCounts(beds) {
  return beds.reduce(
    (acc, bed) => {
      acc.all += 1;
      acc[bed.status] += 1;
      return acc;
    },
    { all: 0, available: 0, reserved: 0, occupied: 0, notInUse: 0 }
  );
}

export default function RoomDetails({ room, onAddBed, onEditRoom, onDeleteRoom, onEditBed, onDeleteBed }) {
  const counts = getCounts(room.beds);
  const chips = [
    ['all', 'All beds', counts.all],
    ['available', statusLabels.available, counts.available],
    ['reserved', statusLabels.reserved, counts.reserved],
    ['occupied', statusLabels.occupied, counts.occupied],
    ['notInUse', statusLabels.notInUse, counts.notInUse],
  ];

  return (
    <section className="panel room-details beds-panel">
      <header className="details-header">
        <div className="details-title">
          <h2>Room {room.name}</h2>
          <button className="icon-button" type="button" onClick={onEditRoom} aria-label="Edit room">
            <EditIcon />
          </button>
        </div>
        <div className="details-actions">
          <Button className="btn--add-bed" icon={<PlusIcon />} onClick={onAddBed}>Add bed</Button>
          <button className="trash-button" type="button" onClick={onDeleteRoom} aria-label="Delete room">
            <TrashIcon />
          </button>
        </div>
      </header>

      <div className="count-row">
        {chips.map(([key, label, count]) => (
          <span className={`count-chip count-chip--${key}`} key={key}>
            {key !== 'all' && <i />}
            {label} <b>{count}</b>
          </span>
        ))}
      </div>

      <div className="beds-grid scroll-area">
        {room.beds.length === 0 ? (
          <p className="empty-text empty-text--center">No beds have been added yet</p>
        ) : (
          room.beds.map((bed) => (
            <BedCard
              key={bed.id}
              bed={bed}
              onEdit={() => onEditBed(bed)}
              onDelete={() => onDeleteBed(bed)}
            />
          ))
        )}
      </div>
    </section>
  );
}
