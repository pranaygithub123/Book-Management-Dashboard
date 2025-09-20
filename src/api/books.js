import { api } from "./index";

export async function fetchBooks({
  serverPage = 1,
  limit = 10,
  search = "",
  genre = "",
  status = ""
}) {
  let allBooks = [];

  const params = {};
  if (genre) params.genre = genre;
  if (status) params.status = status;

  const res = await api.get("/books", { params });
  allBooks = res.data;

  if (search) {
    const lowerSearch = search.toLowerCase();

    allBooks = allBooks.filter(
      (b) =>
        b.title.toLowerCase().includes(lowerSearch) ||
        b.author.toLowerCase().includes(lowerSearch)
    );
  }

  const total = allBooks.length;

  const paginated = allBooks.slice(
    (serverPage - 1) * limit,
    serverPage * limit
  );

  return {
    books: paginated,
    total
  };
}

export const createBook = (book) => api.post("/books", book);
export const updateBook = (id, book) => api.put(`/books/${id}`, book);
export const deleteBook = (id) => api.delete(`/books/${id}`);
export const getBook = (id) => api.get(`/books/${id}`);
