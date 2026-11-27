import Botao from '../components/Botao';
import Mensagem from '../components/Mensagem';

export default function NaoEncontrado() {
  return (
    <section className="cartao">
      <h1>Página não encontrada</h1>
      <Mensagem tipo="vazio">O endereço que você acessou não existe.</Mensagem>
      <Botao to="/pontos">Ir para a lista</Botao>
    </section>
  );
}