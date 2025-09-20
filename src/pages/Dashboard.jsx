import React, { useState } from "react";
import { Box, TextField, MenuItem, Button, Paper, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import BookTable from "../components/BookTable";
import BookForm from "../components/BookForm";
import { useBooks } from "../hooks/useBooks";

const GENRES = [
  "All",
  "Fiction",
  "Dystopian",
  "Programming",
  "History",
  "Fantasy",
  "Self-Help"
];
const STATUS = ["All", "Available", "Issued"];

export default function Dashboard() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [status, setStatus] = useState("All");
  const [openForm, setOpenForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const rowsPerPage = 10;
  const serverPage = page + 1;
  const genreFilter = genre === "All" ? "" : genre;
  const statusFilter = status === "All" ? "" : status;

  const { data, isLoading } = useBooks({
    serverPage,
    limit: rowsPerPage,
    search,
    genre: genreFilter,
    status: statusFilter
  });

  const handleOpenCreate = () => {
    setEditingBook(null);
    setOpenForm(true);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setOpenForm(true);
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 3 } }}>
      <Paper sx={{ p: 2, mb: 5 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems={{ xs: "stretch", sm: "center" }}
        >
          <TextField
            label="Search"
            placeholder="By title or author"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 220 } }}
          />
          <TextField
            select
            label="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 150 } }}
          >
            {GENRES.map((g) => (
              <MenuItem key={g} value={g}>
                {g}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 150 } }}
          >
            {STATUS.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </TextField>
          <Box flexGrow={1} />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenCreate}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Add Book
          </Button>
        </Stack>
      </Paper>

      <BookTable
        books={data?.books || []}
        total={data?.total || 0}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(newPage) => setPage(newPage)}
        onEdit={handleEdit}
        loading={isLoading}
      />

      <BookForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        editingBook={editingBook}
        onSuccess={() => setOpenForm(false)}
      />
    </Box>
  );
}
