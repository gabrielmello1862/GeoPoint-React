import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { atualizarPonto, buscarPonto } from '../services/api';
import Botao from '../components/Botao';
import FormPonto from '../components/FormPonto';
import Mensagem from '../components/Mensagem';

export default function EdicaoPonto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ponto, setPonto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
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

  async function handleSalvar(dados) {
    setSalvando(true);
    setErro('');
    try {
      await atualizarPonto(id, dados);
      navigate('/pontos');
    } catch (e) {
      setErro(e.message);
      setSalvando(false);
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
      <h1>Editar ponto</h1>
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      <FormPonto pontoInicial={ponto} onSalvar={handleSalvar} salvando={salvando} />
    </section>
  );
}