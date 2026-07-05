import { CloseIcon } from './Icons.jsx';

export default function Modal({ title, subtitle, icon, children, footer, onClose, size = 'form' }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <section className={`modal modal--${size}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header className="modal__header">
          <div>
            <h2 id="modal-title">{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {icon ? (
            <span className="modal__icon" aria-hidden="true">{icon}</span>
          ) : (
            <button className="icon-button modal__close" type="button" onClick={onClose} aria-label="Close modal">
              <CloseIcon />
            </button>
          )}
        </header>
        <div className="modal__body">{children}</div>
        {footer && <footer className="modal__footer">{footer}</footer>}
      </section>
    </div>
  );
}
