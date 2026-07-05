import Button from './Button.jsx';
import { DoorIcon, LockIcon, PlusIcon } from './Icons.jsx';

function roomUsedCount(room) {
  return room.beds.filter((bed) => bed.status === 'reserved' || bed.status === 'occupied').length;
}

export default function RoomsPanel({ rooms, selectedId, onSelect, onAddRoom }) {
  return (
    <section className="panel rooms-panel">
      <header className="panel-header">
        <h2><DoorIcon /> Rooms</h2>
        <Button className="btn--add-room" icon={<PlusIcon />} onClick={onAddRoom}>Add room</Button>
      </header>

      <div className="room-list scroll-area">
        {rooms.length === 0 ? (
          <p className="empty-text">No rooms have been added yet</p>
        ) : (
          rooms.map((room) => (
            <button
              key={room.id}
              type="button"
              className={`room-row ${room.id === selectedId ? 'room-row--active' : ''}`}
              onClick={() => onSelect(room.id)}
            >
              <span>{room.name}</span>
              <span className={`${roomUsedCount(room) === room.beds.length ? 'room-count--full' : 'room-count'}`}><LockIcon /> {roomUsedCount(room)} / {room.beds.length} beds</span>
            </button>
          ))
        )}
      </div>
    </section>
  );
}
