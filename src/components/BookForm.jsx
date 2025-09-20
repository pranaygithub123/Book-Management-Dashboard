import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Stack,
  Divider
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { useCreateBook, useUpdateBook } from "../hooks/useBooks";
import { useSnackbar } from "notistack";

const GENRES = [
  "Fiction",
  "Dystopian",
  "Programming",
  "History",
  "Fantasy",
  "Self-Help"
];
const STATUS = ["Available", "Issued"];

export default function BookForm({ open, onClose, editingBook, onSuccess }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, errors }
  } = useForm({
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      year: "",
      status: "Available"
    }
  });

  useEffect(() => {
    if (editingBook) {
      reset({
        title: editingBook.title || "",
        author: editingBook.author || "",
        genre: editingBook.genre || "",
        year: editingBook.year || "",
        status: editingBook.status || "Available"
      });
    } else {
      reset({
        title: "",
        author: "",
        genre: "",
        year: "",
        status: "Available"
      });
    }
  }, [editingBook, reset, open]);

  const createMutation = useCreateBook();
  const updateMutation = useUpdateBook();
  const { enqueueSnackbar } = useSnackbar();

  const onSubmit = async (data) => {
    if (!isDirty) {
      enqueueSnackbar("No changes made", { variant: "error" });
      return;
    }

    try {
      if (editingBook) {
        await updateMutation.mutateAsync({ id: editingBook.id, payload: data });
        enqueueSnackbar("Book Updated", { variant: "success" });
      } else {
        await createMutation.mutateAsync(data);
        enqueueSnackbar("Book Created", { variant: "success" });
      }

      onClose();

      if (onSuccess) onSuccess();
    } catch (err) {
      enqueueSnackbar("Operation failed", { variant: "error" });
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          m: { xs: 1 } // Mobile margin
        }
      }}
    >
      <DialogTitle sx={{ pb: 1, fontWeight: 600 }}>
        {editingBook ? "Edit Book" : "Add Book"}
      </DialogTitle>
      <Divider />
      <DialogContent sx={{ pt: 3 }}>
        <form id="book-form" onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={3} mt={1}>
            <Controller
              name="title"
              control={control}
              rules={{ required: "Title required" }}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="Title"
                  fullWidth
                  size="small"
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
            <Controller
              name="author"
              control={control}
              rules={{ required: "Author required" }}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="Author"
                  fullWidth
                  size="small"
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
            <Controller
              name="genre"
              control={control}
              rules={{ required: "Genre required" }}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  select
                  label="Genre"
                  fullWidth
                  size="small"
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                >
                  {GENRES.map((g) => (
                    <MenuItem key={g} value={g}>
                      {g}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
            <Controller
              name="year"
              control={control}
              rules={{
                required: "Year is required",
                validate: (v) => {
                  const num = Number(v);
                  if (isNaN(num) || num <= 0) return "Enter a valid year";
                  if (v.toString().length > 4)
                    return "Year cannot exceed 4 digits";
                  return true;
                }
              }}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="Published Year"
                  type="number"
                  inputProps={{ min: 0 }}
                  fullWidth
                  size="small"
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Status"
                  fullWidth
                  size="small"
                >
                  {STATUS.map((s) => (
                    <MenuItem key={s} value={s}>
                      {s}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Stack>
        </form>
      </DialogContent>
      <Divider />
      <DialogActions
        sx={{
          p: 2,
          flexDirection: { xs: "column-reverse", sm: "row" },
          gap: 1
        }}
      >
        <Button
          onClick={onClose}
          variant="outlined"
          fullWidth={{ xs: true, sm: false }}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          form="book-form"
          variant="contained"
          fullWidth={{ xs: true, sm: false }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
