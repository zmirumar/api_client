import axios from "axios";

const BASE_URL = "https://picsum.photos";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const API = {
  getPhoto: async (): Promise<string> => {
    const randomSeed = Math.random();
    return `${BASE_URL}/700/700?random=${randomSeed}`;
  },


};