import axios from "axios";

const API_BASE_URL = "https://dragonball-api.com/api";

// Membuat instance axios
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Fungsi untuk mengambil semua karakter (menggunakan pagination untuk mendapatkan semua data)
export const getAllCharacters = async (limit, page) => {
  try {
    const params = {};
    if (limit) params.limit = limit;
    if (page) params.page = page;

    const response = await api.get("/characters", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching characters:", error);
    throw error;
  }
};

// Fungsi untuk mengambil SEMUA karakter dari semua halaman
export const getAllCharactersComplete = async () => {
  try {
    let allCharacters = [];
    let currentPage = 1;
    let totalPages = 1;

    do {
      const response = await api.get(
        `/characters?page=${currentPage}&limit=20`
      );
      allCharacters = [...allCharacters, ...response.data.items];
      totalPages = response.data.meta.totalPages;
      currentPage++;
    } while (currentPage <= totalPages);

    return { items: allCharacters, meta: { totalItems: allCharacters.length } };
  } catch (error) {
    console.error("Error fetching all characters:", error);
    throw error;
  }
};

// Fungsi untuk mengambil karakter berdasarkan ID
export const getCharacterById = async (id) => {
  try {
    const response = await api.get(`/characters/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching character with ID ${id}:`, error);
    throw error;
  }
};

// Fungsi untuk mengambil semua planet (menggunakan pagination untuk mendapatkan semua data)
export const getAllPlanets = async (limit, page) => {
  try {
    const params = {};
    if (limit) params.limit = limit;
    if (page) params.page = page;

    const response = await api.get("/planets", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching planets:", error);
    throw error;
  }
};

// Fungsi untuk mengambil SEMUA planet dari semua halaman
export const getAllPlanetsComplete = async () => {
  try {
    let allPlanets = [];
    let currentPage = 1;
    let totalPages = 1;

    do {
      const response = await api.get(`/planets?page=${currentPage}&limit=20`);
      allPlanets = [...allPlanets, ...response.data.items];
      totalPages = response.data.meta.totalPages;
      currentPage++;
    } while (currentPage <= totalPages);

    return { items: allPlanets, meta: { totalItems: allPlanets.length } };
  } catch (error) {
    console.error("Error fetching all planets:", error);
    throw error;
  }
};

// Fungsi untuk mengambil planet berdasarkan ID
export const getPlanetById = async (id) => {
  try {
    const response = await api.get(`/planets/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching planet with ID ${id}:`, error);
    throw error;
  }
};
