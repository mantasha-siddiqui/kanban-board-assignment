import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from "@mui/material";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message?: string; 
};

export default function ConfirmDeleteModal({ open, onClose, onConfirm, message }: Props) {
  return (
  <Dialog
      open={open}
onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "90%", sm: "400px", md: "500px" }, 
          margin: 0,
          bottom: "10%",                                    
          borderRadius: 2,                              
        },
      }}
    >
      <DialogTitle>Confirm Action</DialogTitle>
      <DialogContent>
        <Typography variant="body1">
          {message || "Are you sure you want to perform this action?"}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" color="error">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
