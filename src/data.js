export const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'rooms', label: 'Rooms & Beds' },
  { id: 'employees', label: 'Employees', count: 35 },
  { id: 'notes', label: 'Notes', count: 0 },
];

export const statusLabels = {
  available: 'Available',
  reserved: 'Reserved',
  occupied: 'Occupied',
  notInUse: 'Not in use',
};

export const initialRooms = [
  {
    id: 1,
    name: '№ 1',
    beds: [
      { id: 1, name: 'Bed 1', status: 'available' },
      { id: 2, name: 'Bed 2', status: 'available' },
      {
        id: 3,
        name: 'Bed 1',
        status: 'reserved',
        resident: {
          name: 'Ann Terry',
          meta: '20/08/2012 · 14 years old',
        },
      },
      {
        id: 4,
        name: 'Bed 5',
        status: 'occupied',
        resident: {
          name: 'Ann Terry',
          meta: '20/08/2012 · 14 years old',
        },
      },
      {
        id: 5,
        name: 'Bed 7',
        status: 'notInUse',
        reason: 'Bed frame is damaged and needs repair',
      },
      {
        id: 6,
        name: 'Bed 8',
        status: 'notInUse',
        reason: 'Bed frame is damaged and needs repair',
      },
      { id: 7, name: 'Bed 9', status: 'available' },
      { id: 8, name: 'Bed 10', status: 'reserved' },
    ],
  },
  {
    id: 2,
    name: '№ 2',
    beds: Array.from({ length: 12 }, (_, index) => ({
      id: 20 + index,
      name: `Bed ${index + 1}`,
      status: index < 11 ? 'occupied' : 'available',
      resident: index < 11 ? { name: 'Ann Terry', meta: '20/08/2012 · 14 years old' } : null,
    })),
  },
  {
    id: 3,
    name: '№ 3',
    beds: Array.from({ length: 12 }, (_, index) => ({
      id: 40 + index,
      name: `Bed ${index + 1}`,
      status: 'occupied',
      resident: { name: 'Ann Terry', meta: '20/08/2012 · 14 years old' },
    })),
  },
  {
    id: 4,
    name: '№ 4',
    beds: Array.from({ length: 12 }, (_, index) => ({
      id: 60 + index,
      name: `Bed ${index + 1}`,
      status: index < 11 ? 'occupied' : 'available',
      resident: index < 11 ? { name: 'Ann Terry', meta: '20/08/2012 · 14 years old' } : null,
    })),
  },
];
