import { create } from "zustand";
import api from "../services/api";

const getSavedUser = () => {
  const data = localStorage.getItem("user");
  return data ? JSON.parse(data) : null;
};

const useAuthStore = create((set) => ({
  user: getSavedUser(),

  register: async (data) => {
    const res = await api.post("/auth/register", data);

    localStorage.setItem("user", JSON.stringify(res.data));

    set({
      user: res.data
    });
  },

  login: async (data) => {
    const res = await api.post("/auth/login", data);

    localStorage.setItem("user", JSON.stringify(res.data));

    set({
      user: res.data
    });
  },

  logout: () => {
    localStorage.removeItem("user");

    set({
      user: null
    });
  }
}));

export default useAuthStore;