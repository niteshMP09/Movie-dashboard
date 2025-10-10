import apiClient from "./apiClient.ts";

export const getMovies = async () => {
  const { data } = await apiClient.get("/movies");
  return data;
};
export const getMovieById = async (id: number) => {
  const { data } = await apiClient.get(`/movies/${id}`);
  return data;
};

export const createMovie = async (
  title: string,
  publishingYear: number,
  poster: File
) => {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("publishingYear", publishingYear.toString());
  formData.append("poster", poster);

  const { data } = await apiClient.post("/movies", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
};

export const updateMovie = async (id: number, formData: FormData) => {
  const { data } = await apiClient.put(`/movies/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const deleteMovie = async (id: number) => {
  const { data } = await apiClient.delete(`/movies/${id}`);
  return data;
};
