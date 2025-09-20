import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as booksApi from "../api/books";

const getNextId = async () => {
  const res = await booksApi.fetchBooks({
    serverPage: 1,
    limit: 1000,
    search: "",
    genre: "",
    status: ""
  });
  const books = res.books || [];
  const numericIds = books.map((b) => parseInt(b.id)).filter((n) => !isNaN(n));
  const maxId = numericIds.length ? Math.max(...numericIds) : 0;
  return (maxId + 1).toString();
};

export function useBooks({
  serverPage = 1,
  limit = 10,
  search = "",
  genre = "",
  status = ""
}) {
  return useQuery({
    queryKey: ["books", serverPage, limit, search, genre, status],
    queryFn: async () => {
      const res = await booksApi.fetchBooks({
        serverPage: 1,
        limit: 1000,
        search: "",
        genre,
        status
      });
      let allBooks = res.books;

      if (search) {
        const lowerSearch = search.toLowerCase();
        allBooks = allBooks.filter(
          (b) =>
            b.title.toLowerCase().includes(lowerSearch) ||
            b.author.toLowerCase().includes(lowerSearch)
        );
      }

      const sortedBooks = allBooks.sort(
        (a, b) => parseInt(a.id) - parseInt(b.id)
      );

      const paginated = sortedBooks.slice(
        (serverPage - 1) * limit,
        serverPage * limit
      );

      return { books: paginated, total: sortedBooks.length };
    },
    placeholderData: (prev) => prev
  });
}

export function useCreateBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const nextId = await getNextId();
      const bookToCreate = { ...payload, id: nextId };
      return booksApi.createBook(bookToCreate);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["books"] })
  });
}

export function useUpdateBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => booksApi.updateBook(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["books"] })
  });
}

export function useDeleteBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => booksApi.deleteBook(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["books"] })
  });
}
