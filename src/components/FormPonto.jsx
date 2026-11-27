import { useState } from 'react';
import Botao from './Botao';
import CampoTexto from './CampoTexto';

const VALORES_VAZIOS = { name: '', description: '', latitude: '', longitude: '' };

// Aceita vírgula ou ponto. Campo vazio vira NaN (Number('') seria 0, o que passaria na validação).
function lerNumero(texto) {
  const limpo = texto.trim().replace(',', '.');
  if (limpo === '') return NaN;
  return Number(limpo);
}

function paraValoresDoFormulario(ponto) {
  return {
    name: ponto.name,
    description: ponto.description ?? '',
    latitude: String(ponto.latitude),
    longitude: String(ponto.longitude),
  };
}

function validar({ name, description, latitude, longitude }) {
  const erros = {};

  const nome = name.trim();
  if (!nome) erros.name = 'O nome é obrigatório.';
  else if (nome.length > 100) erros.name = 'O nome deve ter no máximo 100 caracteres.';

  if (description.trim().length > 255) {
    erros.description = 'A descrição deve ter no máximo 255 caracteres.';
  }

  const lat = lerNumero(latitude);
  if (Number.isNaN(lat)) erros.latitude = 'Informe a latitude (um número).';
  else if (lat < -90 || lat > 90) erros.latitude = 'A latitude deve estar entre -90 e 90.';

  const lng = lerNumero(longitude);
  if (Number.isNaN(lng)) erros.longitude = 'Informe a longitude (um número).';
  else if (lng < -180 || lng > 180) erros.longitude = 'A longitude deve estar entre -180 e 180.';

  return erros;
}

export default function FormPonto({ pontoInicial, onSalvar, salvando }) {
  const [valores, setValores] = useState(
    pontoInicial ? paraValoresDoFormulario(pontoInicial) : VALORES_VAZIOS
  );
  const [erros, setErros] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValores((atual) => ({ ...atual, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const novosErros = validar(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    // Não envia id: a API gera no cadastro e o recebe pela URL na edição
    onSalvar({
      name: valores.name.trim(),
      description: valores.description.trim(),
      latitude: lerNumero(valores.latitude),
      longitude: lerNumero(valores.longitude),
    });
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      <CampoTexto
        id="name"
        rotulo="Nome *"
        valor={valores.name}
        onChange={handleChange}
        erro={erros.name}
      />
      <CampoTexto
        id="description"
        rotulo="Descrição"
        valor={valores.description}
        onChange={handleChange}
        erro={erros.description}
      />
      <CampoTexto
        id="latitude"
        rotulo="Latitude * (-90 a 90)"
        valor={valores.latitude}
        onChange={handleChange}
        erro={erros.latitude}
        inputMode="decimal"
      />
      <CampoTexto
        id="longitude"
        rotulo="Longitude * (-180 a 180)"
        valor={valores.longitude}
        onChange={handleChange}
        erro={erros.longitude}
        inputMode="decimal"
      />

      <div className="formulario-acoes">
        <Botao type="submit" desabilitado={salvando}>
          {salvando ? 'Salvando...' : 'Salvar'}
        </Botao>
        <Botao to="/pontos" variante="secundario">
          Cancelar
        </Botao>
      </div>
    </form>
  );
}