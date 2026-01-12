import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useDroppable } from "@dnd-kit/core";
import { useState } from "react";
import type { ColumnType } from "../types/kanban";
import CardItem from "./CardItem";
import AddCardModal from "../Modals/AddCardModal";

type Props = {
  column: ColumnType;
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
};

export default function Column({ column, setColumns }: Props) {
const { setNodeRef } = useDroppable({ id: `column-${column.id}` });
  const [modalOpen, setModalOpen] = useState(false);

  const handleAddCard = (title: string) => {
    setColumns(prev =>
      prev.map(col =>
        col.id === column.id
          ? { ...col, cards: [...col.cards, { id: Date.now().toString(), title }] }
          : col
      )
    );
  };

  const headerColor =
    column.id === "todo"
      ? "#007bff"
      : column.id === "inprogress"
      ? "#ff9800"
      : "#4caf50";

  return (
    <Box
      ref={setNodeRef}
      sx={{
        backgroundColor: "#f4f5f7",
        padding: 2,
        borderRadius: 2,
        minHeight: "80vh",
      }}
    >
      {/* Column Header */}
      <Box
        sx={{
          backgroundColor: headerColor,
          color: "white",
          borderRadius: 1,
          padding: "4px 8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 1,
        }}
      >
        <Typography variant="subtitle1">{column.title}</Typography>

        <Button
          size="small"
          onClick={() => setModalOpen(true)}
          sx={{
            color: "black",
            minWidth: "30px",
            width: "30px",
            height: "30px",
            borderRadius: "20%",
            bgcolor: "white",
            padding: 0,
          }}
        >
          <AddIcon fontSize="small" />
        </Button>
      </Box>

      {/* Cards */}
      {column.cards.map(card => (
        <CardItem
          key={card.id}
          card={card}
          columnId={column.id}
          setColumns={setColumns}
          borderColor={headerColor}
        />
      ))}

      <AddCardModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddCard}
      />
    </Box>
  );
}
