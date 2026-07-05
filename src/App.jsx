import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import FacilityHeader from './components/FacilityHeader.jsx';
import Tabs from './components/Tabs.jsx';
import RoomsPanel from './components/RoomsPanel.jsx';
import RoomDetails from './components/RoomDetails.jsx';
import FormDialog from './components/FormDialog.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import { initialRooms } from './data.js';
import './styles.css';

function getUsedBeds(rooms) {
  return rooms.reduce((total, room) => {
    return total + room.beds.filter((bed) => bed.status === 'reserved' || bed.status === 'occupied').length;
  }, 0);
}

function nextId() {
  return Number(`${Date.now()}${Math.floor(Math.random() * 100)}`);
}

export default function App() {
  const [rooms, setRooms] = useState(initialRooms);
  const [selectedRoomId, setSelectedRoomId] = useState(initialRooms[0]?.id ?? null);
  const [form, setForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const selectedRoom = useMemo(
    () => rooms.find((room) => room.id === selectedRoomId) ?? rooms[0] ?? null,
    [rooms, selectedRoomId]
  );

  const totalBeds = rooms.reduce((total, room) => total + room.beds.length, 0);
  const usedBeds = getUsedBeds(rooms);

  function addRoom(name) {
    const room = { id: nextId(), name, beds: [] };
    setRooms((current) => [...current, room]);
    setSelectedRoomId(room.id);
    setForm(null);
  }

  function editRoom(name) {
    setRooms((current) => current.map((room) => (
      room.id === selectedRoom.id ? { ...room, name } : room
    )));
    setForm(null);
  }

  function addBed(name) {
    setRooms((current) => current.map((room) => {
      if (room.id !== selectedRoom.id) return room;
      return {
        ...room,
        beds: [...room.beds, { id: nextId(), name, status: 'available' }],
      };
    }));
    setForm(null);
  }

  function editBed(name) {
    setRooms((current) => current.map((room) => {
      if (room.id !== selectedRoom.id) return room;
      return {
        ...room,
        beds: room.beds.map((bed) => (
          bed.id === form.item.id ? { ...bed, name } : bed
        )),
      };
    }));
    setForm(null);
  }

  function confirmDelete() {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'room') {
      setRooms((current) => {
        const nextRooms = current.filter((room) => room.id !== deleteTarget.item.id);
        setSelectedRoomId(nextRooms[0]?.id ?? null);
        return nextRooms;
      });
    }

    if (deleteTarget.type === 'bed') {
      setRooms((current) => current.map((room) => {
        if (room.id !== selectedRoom.id) return room;
        return {
          ...room,
          beds: room.beds.filter((bed) => bed.id !== deleteTarget.item.id),
        };
      }));
    }

    setDeleteTarget(null);
  }

  function submitForm(name) {
    if (form.type === 'room' && form.mode === 'add') addRoom(name);
    if (form.type === 'room' && form.mode === 'edit') editRoom(name);
    if (form.type === 'bed' && form.mode === 'add') addBed(name);
    if (form.type === 'bed' && form.mode === 'edit') editBed(name);
  }

  return (
    <div className="app-shell facility-page">
      <Sidebar />
      <main className="main-view facility-main">
        <FacilityHeader roomsCount={rooms.length} usedBeds={usedBeds} totalBeds={totalBeds} />
        <Tabs />

        <div className={`content-grid rooms-beds ${!selectedRoom ? 'content-grid--empty' : ''}`}>
          <RoomsPanel
            rooms={rooms}
            selectedId={selectedRoom?.id}
            onSelect={setSelectedRoomId}
            onAddRoom={() => setForm({ type: 'room', mode: 'add' })}
          />

          {selectedRoom && (
            <RoomDetails
              room={selectedRoom}
              onAddBed={() => setForm({ type: 'bed', mode: 'add' })}
              onEditRoom={() => setForm({ type: 'room', mode: 'edit', item: selectedRoom })}
              onDeleteRoom={() => setDeleteTarget({ type: 'room', item: selectedRoom })}
              onEditBed={(bed) => setForm({ type: 'bed', mode: 'edit', item: bed })}
              onDeleteBed={(bed) => setDeleteTarget({ type: 'bed', item: bed })}
            />
          )}
        </div>
      </main>

      {form && (
        <FormDialog
          type={form.type}
          mode={form.mode}
          value={form.item?.name ?? ''}
          onCancel={() => setForm(null)}
          onSubmit={submitForm}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title={`Delete ${deleteTarget.type}?`}
          text={`Are you sure you want to delete this ${deleteTarget.type}?`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
