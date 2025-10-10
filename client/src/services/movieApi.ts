import apiClient from "./apiClient";

export const movieApi = {
  getMovies: async () => {
    const { data } = await apiClient.get("/movies");
    return data;
  },

  getMovieById: async (id: number) => {
    const { data } = await apiClient.get(`/movies/${id}`);
    return data;
  },

  createMovie: async (title: string, publishingYear: number, poster: File) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("publishingYear", publishingYear.toString());
    formData.append("poster", poster);

    const { data } = await apiClient.post("/movies", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return data;
  },

  updateMovie: async (id: number, formData: FormData) => {
    const { data } = await apiClient.put(`/movies/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  deleteMovie: async (id: number) => {
    const { data } = await apiClient.delete(`/movies/${id}`);
    return data;
  },
};
