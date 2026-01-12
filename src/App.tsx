import React from "react";
import KanbanBoard from "./Components/KanbanBoard";
import { Box } from "@mui/material";

const App: React.FC = () => {
  return (
    <Box
      sx={{
        width: "80%",               
        display: "flex",          
        justifyContent: "center",  
        alignItems: "center",      
        margin: "0 auto",        
        padding: 2,               
        backgroundColor: "#f0f2f5"  
      }}
    >
      <KanbanBoard />
    </Box>
  );
};

export default App;
