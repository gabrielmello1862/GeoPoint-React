import { useEffect, useState } from 'react';
import { excluirPonto, listarPontos } from '../services/api';
import Botao from '../components/Botao';
import FiltroPontos from '../components/FiltroPontos';
import Mensagem from '../components/Mensagem';
import TabelaPontos from '../components/TabelaPontos';

export default function ListaPontos() {
  const [pontos, setPontos] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erroCarga, setErroCarga] = useState('');
  const [erroAcao, setErroAcao] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setPontos(await listarPontos());
      } catch (erro) {
        setErroCarga(erro.message);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  async function handleExcluir(ponto) {
    if (!window.confirm(`Deseja excluir o ponto "${ponto.name}"?`)) return;

    setErroAcao('');
    try {
      await excluirPonto(ponto.id);
      setPontos((atual) => atual.filter((p) => p.id !== ponto.id));
    } catch (erro) {
      setErroAcao(erro.message);
    }
  }

  const termo = filtro.trim().toLowerCase();
  const pontosFiltrados = pontos.filter(
    (ponto) =>
      ponto.name.toLowerCase().includes(termo) ||
      (ponto.description ?? '').toLowerCase().includes(termo)
  );

  return (
    <section className="cartao">
      <div className="barra-topo">
        <h1>Pontos geográficos</h1>
        <Botao to="/pontos/novo">Novo ponto</Botao>
      </div>

      {carregando && <Mensagem tipo="carregando">Carregando...</Mensagem>}

      {!carregando && erroCarga && <Mensagem tipo="erro">{erroCarga}</Mensagem>}

      {!carregando && !erroCarga && (
        <>
          <FiltroPontos valor={filtro} onChange={setFiltro} />

          {erroAcao && <Mensagem tipo="erro">{erroAcao}</Mensagem>}

          {pontosFiltrados.length === 0 ? (
            <Mensagem tipo="vazio">Nenhum ponto encontrado.</Mensagem>
          ) : (
            <TabelaPontos pontos={pontosFiltrados} onExcluir={handleExcluir} />
          )}
        </>
      )}
    </section>
  );
}