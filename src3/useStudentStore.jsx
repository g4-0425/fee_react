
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

            if (error) throw error;

            set({ students: data || [] });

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
                .select()
                .single();

            if (error) throw error;

            set((store) => ({
                students: [...store.students, data],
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
                .select()
                .maybeSingle();

            if (error) throw error;

            if (!data) {
                throw new Error("Student not found or update not permitted.");
            }

            set((store) => ({
                students: store.students.map((student) =>
                    String(student.id) === String(id) ? data : student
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
        set({ isLoading: true });

        try {
            const { error } = await supabase
                .from("students")
                .delete()
                .eq("id", id);

            if (error) throw error;

            set((store) => ({
                students: store.students.filter(
                    (student) => String(student.id) !== String(id)
                ),
            }));

            return { success: true };
        } catch (err) {
            return {
                success: false,
                message: err.message || "Could not remove student.",
            };
        } finally {
            set({ isLoading: false });
        }
    },
}));
