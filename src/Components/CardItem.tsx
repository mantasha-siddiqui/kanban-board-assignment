    import { Box, IconButton, TextField } from "@mui/material";
    import DeleteIcon from "@mui/icons-material/Delete";
    import { useDraggable } from "@dnd-kit/core";
    import { CSS } from "@dnd-kit/utilities";
    import { useState } from "react";
    import type { CardType, ColumnType } from "../types/kanban";
    import ConfirmDeleteModal from "../Modals/ConfirmDeleteModal";

    type Props = {
    card: CardType;
    columnId: string;
    setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
    borderColor: string;
    };

    export default function CardItem({
    card,
    columnId,
    setColumns,
    borderColor,
    }: Props) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: card.id,
    });

    const style = {
        transform: CSS.Translate.toString(transform),
    };

    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(card.title);
    const [confirmOpen, setConfirmOpen] = useState(false);

    const saveTitle = () => {
        setColumns(prev =>
        prev.map(col =>
            col.id === columnId
            ? {
                ...col,
                cards: col.cards.map(c =>
                    c.id === card.id ? { ...c, title } : c
                ),
                }
            : col
        )
        );
        setEditing(false);
    };

    const deleteCard = () => {
        setColumns(prev =>
        prev.map(col =>
            col.id === columnId
            ? { ...col, cards: col.cards.filter(c => c.id !== card.id) }
            : col
        )
        );
    };

    const handleConfirmDelete = () => {
        deleteCard();
        setConfirmOpen(false);
    };

    return (
        <>
        <Box
    ref={setNodeRef}
    style={style}
    sx={{
        backgroundColor: "white",
        padding: 1,
        borderRadius: 1,
        marginTop: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        cursor: "default",
        borderLeft: `4px solid ${borderColor}`,
    }}
    >
{/* Draggable handle only */}
<Box {...attributes} {...listeners} sx={{ cursor: "grab", marginRight: 1 }}>
  <span>::</span> {/* drag handle icon */}
</Box>

{/* Card title */}
<Box sx={{ flex: 1 }}>
  {editing ? (
    <TextField
      size="small"
      value={title}
      onChange={e => setTitle(e.target.value)}
      onBlur={saveTitle}
      autoFocus
      fullWidth
      onClick={e => e.stopPropagation()} 
    />
  ) : (
    <span
      onDoubleClick={() => setEditing(true)}
      onClick={e => e.stopPropagation()} 
    >
      {card.title}
    </span>
  )}
</Box>


    {/* Delete button */}
{columnId !== "done" && (
  <IconButton
    size="small"
    onClick={e => {
      e.stopPropagation();
      setConfirmOpen(true);
    }}
    sx={{ color: "red" }}
  >
    <DeleteIcon fontSize="small" />
  </IconButton>
)}

    </Box>

        {/* Confirm Delete Modal */}
        <ConfirmDeleteModal
            open={confirmOpen}
            onClose={() => setConfirmOpen(false)}
            onConfirm={handleConfirmDelete}
            message={`Are you sure you want to delete "${card.title}"?`}
        />
        </>
    );
    }
