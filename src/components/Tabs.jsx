import { tabs } from '../data.js';

export default function Tabs() {
  return (
    <div className="tabs" role="tablist" aria-label="Facility sections">
      {tabs.map((tab) => (
        <button
          className={`tab tab--${tab.id} ${tab.id === 'rooms' ? 'tab--active' : ''}`}
          type="button"
          key={tab.id}
        >
          {tab.label}
          {typeof tab.count === 'number' && <span>{tab.count}</span>}
        </button>
      ))}
    </div>
  );
}
