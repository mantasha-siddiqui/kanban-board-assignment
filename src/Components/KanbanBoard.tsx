import { useState } from "react";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { initialColumns } from "../data/mockData";
import type { ColumnType } from "../types/kanban";
import Column from "./Column";

export default function KanbanBoard() {
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns);

  const theme = useTheme();

  // Treat tablets and smaller as "mobile" for stacking
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // md = 900px

 const handleDragEnd = (event: DragEndEvent) => {
  const { active, over } = event;
  if (!over) return;

  const cardId = active.id; // card being dragged
  const targetColumnId = String(over.id).replace("column-", ""); // convert to string first

  // Find source and target columns
  const sourceColumn = columns.find(col => col.cards.some(c => c.id === cardId));
  const targetColumn = columns.find(col => col.id === targetColumnId);
  if (!sourceColumn || !targetColumn) return;

  const card = sourceColumn.cards.find(c => c.id === cardId)!;

  setColumns(prev =>
    prev.map(col => {
      if (col.id === sourceColumn.id) {
        return { ...col, cards: col.cards.filter(c => c.id !== card.id) };
      }
      if (col.id === targetColumn.id) {
        return { ...col, cards: [...col.cards, card] };
      }
      return col;
    })
  );
};


  return (
    <DndContext onDragEnd={handleDragEnd}>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: isMobile ? "wrap" : "nowrap", // wrap on tablets + mobile
          padding: 2,
          overflowX: isMobile ? "visible" : "auto",
          justifyContent: isMobile ? "center" : "flex-start",
        }}
      >
        {columns.map(column => (
          <Box
            key={column.id}
            sx={{
              flex: isMobile ? "1 1 100%" : "0 0 400px",
              minWidth: isMobile ? "100%" : "400px",
            }}
          >
            <Column column={column} setColumns={setColumns} />
          </Box>
        ))}
      </Box>
    </DndContext>
  );
}
