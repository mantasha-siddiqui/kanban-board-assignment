import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button } from "@mui/material";

type Props = {
  open: boolean;
  onClose: () => void;
  onAdd: (title: string) => void;
};

export default function AddCardModal({ open, onClose, onAdd }: Props) {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return; // prevent empty
    onAdd(title);
    setTitle(""); // reset input
    onClose();
  };

  const handleClose = () => {
    setTitle("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: { xs: "90%", sm: "400px", md: "500px" }, 
          margin: 0,
          bottom: "10%",                                  
          borderRadius: 2,                              
        },
      }}
    >
      <DialogTitle>Add New Card</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          fullWidth
          label="Card Title"
          variant="outlined"
          size="medium"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="secondary">
          Cancel
        </Button>
        <Button onClick={handleAdd} variant="contained">
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}
