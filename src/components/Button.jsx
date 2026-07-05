export default function Button({
  children,
  className = '',
  icon,
  variant = 'secondary',
  type = 'button',
  ...props
}) {
  return (
    <button className={`button button--${variant} ${className}`} type={type} {...props}>
      {icon && <span className="button__icon">{icon}</span>}
      {children}
    </button>
  );
}
