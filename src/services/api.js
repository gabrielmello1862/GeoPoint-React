const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '');
const BASE_URL = `${API_URL}/api/points`;

const CABECALHOS_JSON = { 'Content-Type': 'application/json' };

async function requisitar(url, opcoes) {
  let resposta;
  try {
    resposta = await fetch(url, opcoes);
  } catch (erro) {
    console.error('Falha no fetch:', url, erro);
    throw new Error('Não foi possível conectar à API. Verifique se ela está no ar.');
  }

  if (!resposta.ok) {
    let mensagem = `Erro ${resposta.status} ao comunicar com a API.`;
    try {
      const corpo = await resposta.json();
      if (corpo.mensagem || corpo.message) {
        mensagem = corpo.mensagem || corpo.message;
      }
    } catch {
      // resposta sem JSON: mantém a mensagem padrão
    }
    throw new Error(mensagem);
  }

  // DELETE responde 204 sem corpo: não pode chamar resposta.json()
  if (resposta.status === 204) return null;

  return resposta.json();
}

export function listarPontos() {
  return requisitar(BASE_URL);
}

export function buscarPonto(id) {
  return requisitar(`${BASE_URL}/${id}`);
}

export function criarPonto(ponto) {
  return requisitar(BASE_URL, {
    method: 'POST',
    headers: CABECALHOS_JSON,
    body: JSON.stringify(ponto),
  });
}

export function atualizarPonto(id, ponto) {
  return requisitar(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: CABECALHOS_JSON,
    body: JSON.stringify(ponto),
  });
}

export function excluirPonto(id) {
  return requisitar(`${BASE_URL}/${id}`, { method: 'DELETE' });
}