import CampoTexto from './CampoTexto';

export default function FiltroPontos({ valor, onChange }) {
  return (
    <CampoTexto
      id="filtro"
      rotulo="Filtrar por nome ou descrição"
      valor={valor}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Digite para filtrar..."
    />
  );
}