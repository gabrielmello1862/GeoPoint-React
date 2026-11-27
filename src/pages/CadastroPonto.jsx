import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { criarPonto } from '../services/api';
import FormPonto from '../components/FormPonto';
import Mensagem from '../components/Mensagem';

export default function CadastroPonto() {
  const navigate = useNavigate();
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  async function handleSalvar(dados) {
    setSalvando(true);
    setErro('');
    try {
      await criarPonto(dados);
      navigate('/pontos');
    } catch (e) {
      setErro(e.message);
      setSalvando(false);
    }
  }

  return (
    <section className="cartao">
      <h1>Novo ponto</h1>
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      <FormPonto onSalvar={handleSalvar} salvando={salvando} />
    </section>
  );
}