export default function Mensagem({ tipo = 'vazio', children }) {
  return (
    <p className={`mensagem mensagem-${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}