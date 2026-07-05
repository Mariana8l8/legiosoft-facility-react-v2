import Button from './Button.jsx';
import { BedIcon, ChevronDownIcon, CloseIcon, DoorIcon, FacilityIcon } from './Icons.jsx';

export default function FacilityHeader({ roomsCount, usedBeds, totalBeds }) {
  return (
    <>
      <div className="top-line facility-topbar">
        <div className="breadcrumbs">
          <FacilityIcon />
          <span>Facilities</span>
          <span>/</span>
          <strong>Facility Name</strong>
        </div>
        <button className="close-page btn--close" type="button">
          <CloseIcon />
          Close
        </button>
      </div>

      <section className="facility-card facility-header-card">
        <div className="facility-info">
          <h1>
            Facility Name <span>YRC</span>
          </h1>
          <div className="facility-meta">
            <span>Status:</span>
            <span className="active-chip">Active</span>
            <span>Capacity:</span>
            <span className="info-chip info-chip--rooms"><DoorIcon /> {roomsCount} rooms</span>
            <span className="info-chip info-chip--beds"><BedIcon /> {usedBeds} / {totalBeds} beds</span>
          </div>
        </div>
        <Button variant="outline" className="actions-button btn--actions">
          Actions <ChevronDownIcon />
        </Button>
      </section>
    </>
  );
}
