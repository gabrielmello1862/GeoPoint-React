import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { buscarPonto, excluirPonto } from '../services/api';
import Botao from '../components/Botao';
import Mensagem from '../components/Mensagem';

export default function DetalhePonto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ponto, setPonto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setPonto(await buscarPonto(id));
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [id]);

  async function handleExcluir() {
    if (!window.confirm(`Deseja excluir o ponto "${ponto.name}"?`)) return;

    setExcluindo(true);
    setErro('');
    try {
      await excluirPonto(id);
      navigate('/pontos');
    } catch (e) {
      setErro(e.message);
      setExcluindo(false);
    }
  }

  if (carregando) {
    return <Mensagem tipo="carregando">Carregando...</Mensagem>;
  }

  if (!ponto) {
    return (
      <section className="cartao">
        <Mensagem tipo="erro">{erro}</Mensagem>
        <Botao to="/pontos" variante="secundario">
          Voltar para a lista
        </Botao>
      </section>
    );
  }

  return (
    <section className="cartao">
      <h1>{ponto.name}</h1>
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}

      <dl className="detalhe">
        <dt>ID</dt>
        <dd>{ponto.id}</dd>
        <dt>Nome</dt>
        <dd>{ponto.name}</dd>
        <dt>Descrição</dt>
        <dd>{ponto.description || '—'}</dd>
        <dt>Latitude</dt>
        <dd>{ponto.latitude}</dd>
        <dt>Longitude</dt>
        <dd>{ponto.longitude}</dd>
      </dl>

      <div className="formulario-acoes">
        <Botao to={`/pontos/${id}/editar`}>Editar</Botao>
        <Botao variante="perigo" onClick={handleExcluir} desabilitado={excluindo}>
          {excluindo ? 'Excluindo...' : 'Excluir'}
        </Botao>
        <Botao to="/pontos" variante="secundario">
          Voltar
        </Botao>
      </div>
    </section>
  );
}