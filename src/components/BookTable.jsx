import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TableFooter,
  TablePagination,
  Box,
  CircularProgress,
  Typography
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDeleteBook } from "../hooks/useBooks";
import ConfirmDialog from "./ConfirmDialog";
import { useSnackbar } from "notistack";

export default function BookTable({
  books,
  total,
  page,
  rowsPerPage,
  onPageChange,
  onEdit,
  loading
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const { enqueueSnackbar } = useSnackbar();

  const deleteMutation = useDeleteBook();

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    setConfirmOpen(false);
    try {
      await deleteMutation.mutateAsync(selectedId);
      enqueueSnackbar("Book deleted", { variant: "success" });
    } catch (err) {
      enqueueSnackbar("Failed to delete", { variant: "error" });
    }
  };

  return (
    <Paper>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table
          stickyHeader
          sx={{
            minWidth: 650,
            "& th": { backgroundColor: "#f1f5f9", fontWeight: 600 },
            "& tr:hover": { backgroundColor: "#f9fafb" },
            "& tbody tr:nth-of-type(odd)": { backgroundColor: "#fafafa" }
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Author</TableCell>
              <TableCell>Genre</TableCell>
              <TableCell>Published Year</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              Array.from({ length: rowsPerPage }).map((_, idx) => (
                <TableRow key={idx}>
                  <TableCell colSpan={6}>
                    <Box display="flex" alignItems="center" gap={2}>
                      <CircularProgress size={20} />
                      <Typography>Loading...</Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : books.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No books found
                </TableCell>
              </TableRow>
            ) : (
              books.map((b, idx) => (
                <TableRow key={idx}>
                  <TableCell>{b.title}</TableCell>
                  <TableCell>{b.author}</TableCell>
                  <TableCell>{b.genre}</TableCell>
                  <TableCell>{b.year}</TableCell>
                  <TableCell>{b.status}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => onEdit(b)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(b.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={6}>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <TablePagination
                    component="div"
                    count={total}
                    page={page}
                    onPageChange={(event, newPage) => onPageChange(newPage)}
                    rowsPerPage={rowsPerPage}
                    rowsPerPageOptions={[rowsPerPage]}
                  />
                </Box>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete book"
        content="Are you sure you want to delete this book?"
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />
    </Paper>
  );
}
