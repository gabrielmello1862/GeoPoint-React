export default function CampoTexto({ id, rotulo, valor, onChange, erro, ...resto }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{rotulo}</label>
      <input
        id={id}
        name={id}
        type="text"
        value={valor}
        onChange={onChange}
        aria-invalid={Boolean(erro)}
        {...resto}
      />
      {erro && <span className="campo-erro">{erro}</span>}
    </div>
  );
}