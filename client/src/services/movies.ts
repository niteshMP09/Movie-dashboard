import api from "./api";

export const getMovies = async () => {
  const { data } = await api.get("/movies");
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

  const { data } = await api.post("/movies", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
};

export const updateMovie = async (
  id: number,
  title: string,
  publishingYear: number,
  poster?: File
) => {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("publishingYear", publishingYear.toString());
  if (poster) formData.append("poster", poster);

  const { data } = await api.put(`/movies/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
};

export const deleteMovie = async (id: number) => {
  const { data } = await api.delete(`/movies/${id}`);
  return data;
};
