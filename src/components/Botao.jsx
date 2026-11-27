import { Link } from 'react-router-dom';

export default function Botao({
  children,
  variante = 'primario',
  to,
  type = 'button',
  onClick,
  desabilitado = false,
}) {
  const classe = `botao botao-${variante}`;

  if (to) {
    return (
      <Link to={to} className={classe}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classe} onClick={onClick} disabled={desabilitado}>
      {children}
    </button>
  );
}