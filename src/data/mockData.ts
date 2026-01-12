import type { ColumnType } from "../types/kanban";

export const initialColumns: ColumnType[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "1", title: "Create initial project plan" },
      { id: "2", title: "Design landing page" },
      { id: "3", title: "Review codebase structure" },
      { id: "9", title: "Write user stories" },
     
    ]
  },
  {
    id: "inprogress",
    title: "In Progress",
    cards: [
      { id: "4", title: "Implement authentication" },
      { id: "5", title: "Set up database schema" },
      { id: "6", title: "Fix navbar bugs" },
      { id: "12", title: "Integrate payment gateway" },
      { id: "13", title: "Develop user profile page" },
      
    ]
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "7", title: "Organize project repository" },
      { id: "8", title: "Write API documentation" },
      { id: "15", title: "Set up CI/CD pipeline" },
      { id: "16", title: "Initial code review" }
    ]
  }
];
