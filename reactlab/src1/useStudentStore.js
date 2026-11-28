import { create } from "zustand";
import { supabase } from "./supabaseClient";

export const useStudentStore = create((set) => ({
  students: [],
  isLoading: false,

  clearRecords: () => set({ students: [] }),

  getRecords: async () => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase
        .from("students")
        .select("*")
        .order("id", { ascending: true });
      // select * from students order by id asc

      if (error) throw error;
      set({ students: data });
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.message || "Could not load records.",
      };
    } finally {
      set({ isLoading: false });
    }
  },

  addRecord: async (newStudent) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase
        .from("students")
        .insert([newStudent])
        .select();

      if (error) throw error;

      set((store) => ({
        students: [...store.students, data[0]],
      }));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.message || "Could not add student.",
      };
    } finally {
      set({ isLoading: false });
    }
  },

  updateRecord: async (id, updatedData) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase
        .from("students")
        .update(updatedData)
        .eq("id", id)
        .select();

      if (error) throw error;

      set((store) => ({
        students: store.students.map((student) =>
          student.id === id ? data[0] : student,
        ),
      }));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.message || "Could not update student.",
      };
    } finally {
      set({ isLoading: false });
    }
  },

  deleteRecord: async (id) => {
    try {
      const { error } = await supabase.from("students").delete().eq("id", id);
      if (error) throw error;
      set((store) => ({
        students: store.students.filter((student) => student.id !== id),
      }));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.message || "Could not remove student.",
      };
    }
  },
}));