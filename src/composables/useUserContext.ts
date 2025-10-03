// composables/useUserContext.ts
import { reactive, provide, inject } from "vue";
import axios from "axios";

const UserContextSymbol = Symbol("UserContext");

export function createUserContext() {
  const state = reactive({
    filter: { username: "", email: "", gender: "" },
    users: [] as any[],
    loading: false,
    error: "",
    page: 1,
    pageSize: 5,
    total: 0,
    async fetchUsers() {
      state.loading = true;
      state.error = "";
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        let data = res.data.map((u: any, idx: number) => ({
          id: u.id,
          username: u.username,
          email: u.email,
          gender: idx % 2 === 0 ? "Male" : "Female",
          age: 20 + idx,
        }));
        if (state.filter.username) {
          data = data.filter((u) =>
            u.username
              .toLowerCase()
              .includes(state.filter.username.toLowerCase())
          );
        }
        if (state.filter.email) {
          data = data.filter((u) =>
            u.email.toLowerCase().includes(state.filter.email.toLowerCase())
          );
        }
        if (state.filter.gender) {
          data = data.filter((u) => u.gender === state.filter.gender);
        }
        state.total = data.length;
        state.users = data.slice(
          (state.page - 1) * state.pageSize,
          state.page * state.pageSize
        );
      } catch (err: any) {
        state.error = err.message;
      } finally {
        state.loading = false;
      }
    },
  });

  provide(UserContextSymbol, state);
  return state;
}

export function useUserContext() {
  const state = inject<any>(UserContextSymbol);
  if (!state) {
    throw new Error("useUserContext must be used within provider");
  }
  return state;
}
