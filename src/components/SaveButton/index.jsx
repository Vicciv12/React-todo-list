import './button.style.css';

export function SaveButton({ children, ...rest }) {
    return <button {...rest} className="btn">{children}</button>
}