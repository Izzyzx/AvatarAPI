const BASE_URL = "https://adventure-time-api.vercel.app/api/";

// Função para listar todos os personagens
async function getCharacters() {
  const res = await fetch(`${BASE_URL}characters`);
  const data = await res.json();
  return data;
}

// Função para pegar detalhes de um personagem pelo slug
async function getCharacterBySlug(slug) {
  const res = await fetch(`${BASE_URL}characters/${slug}`);
  return await res.json();
}

export default { getCharacters, getCharacterBySlug };
