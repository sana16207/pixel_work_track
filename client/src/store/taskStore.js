import { create } from "zustand";
import api from "../services/api";
import useAuthStore from "./authStore";

const useTaskStore = create((set) => ({
  tasks: [],

  fetchTasks: async () => {
    try {
      const token = useAuthStore.getState().user?.token;

      if (!token) {
        console.log("NO TOKEN");
        return;
      }

      const res = await api.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      set({ tasks: res.data });

    } catch (err) {
      console.log("FETCH TASK ERROR:", err.response?.data || err.message);
    }
  },

  createTask: async (taskData) => {
    try {
      const token = useAuthStore.getState().user?.token;

      if (!token) {
        throw new Error("No token");
      }

      await api.post("/tasks", taskData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      await useTaskStore.getState().fetchTasks();

    } catch (err) {
      console.log("CREATE TASK ERROR:", err.response?.data || err.message);
      throw err;
    }
  },

  toggleTask: async (id) => {
    try {
      const token = useAuthStore.getState().user?.token;

      await api.put(
        `/tasks/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      await useTaskStore.getState().fetchTasks();

    } catch (err) {
      console.log("TOGGLE ERROR:", err.response?.data || err.message);
    }
  },

  deleteTask: async (id) => {
    try {
      const token = useAuthStore.getState().user?.token;

      await api.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      await useTaskStore.getState().fetchTasks();

    } catch (err) {
      console.log("DELETE ERROR:", err.response?.data || err.message);
    }
  }
}));

export default useTaskStore;