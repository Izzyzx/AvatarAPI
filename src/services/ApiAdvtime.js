import axios from 'axios';

const BASE_URL = 'https://adventure-time-api.vercel.app/api';

export const getCharacters = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/characters`);
    return response.data;
  } catch (error) {
    console.error('Erro ao obter personagens:', error);
    return [];
  }
};

export const getCharacter = async (slug) => {
  try {
    const response = await axios.get(`${BASE_URL}/characters/${slug}`);
    return response.data;
  } catch (error) {
    console.error(`Erro ao obter o personagem ${slug}:`, error);
    return null;
  }
};
