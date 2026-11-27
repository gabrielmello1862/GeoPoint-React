import { Link } from 'react-router-dom';
import Botao from './Botao';

export default function LinhaPonto({ ponto, onExcluir }) {
  return (
    <tr>
      <td data-rotulo="Nome">
        <Link to={`/pontos/${ponto.id}`}>{ponto.name}</Link>
      </td>
      <td data-rotulo="Descrição">{ponto.description || '—'}</td>
      <td data-rotulo="Latitude">{ponto.latitude}</td>
      <td data-rotulo="Longitude">{ponto.longitude}</td>
      <td data-rotulo="Ações" className="acoes">
        <Botao to={`/pontos/${ponto.id}`} variante="secundario">
          Ver
        </Botao>
        <Botao to={`/pontos/${ponto.id}/editar`} variante="secundario">
          Editar
        </Botao>
        <Botao variante="perigo" onClick={() => onExcluir(ponto)}>
          Excluir
        </Botao>
      </td>
    </tr>
  );
}