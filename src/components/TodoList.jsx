import { useSelector, useDispatch } from "react-redux";
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Checkbox,
  TextField,
  Button,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { toggleTodo, deleteTodo, editTodo } from "../store/todoSlice";
import { useState } from "react";

function TodoList() {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEditClick = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const handleSave = (id) => {
    if (editText.trim() !== "") {
      dispatch(editTodo({ id, newText: editText }));
    }
    setEditingId(null);
  };

  return (
    <List sx={{ mt: 2 }}>
      {todos.map((todo) => (
        <ListItem
          key={todo.id}
          secondaryAction={
            <>
              <IconButton onClick={() => handleEditClick(todo)}>
                <EditIcon />
              </IconButton>
              <IconButton
                edge="end"
                onClick={() => dispatch(deleteTodo(todo.id))}
              >
                <DeleteIcon />
              </IconButton>
            </>
          }
        >
          <ListItemIcon>
            <Checkbox
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />
          </ListItemIcon>

          {editingId === todo.id ? (
            <Box display="flex" gap={1}>
              <TextField
                size="small"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <Button
                variant="contained"
                size="small"
                onClick={() => handleSave(todo.id)}
              >
                Save
              </Button>
              <Button
                size="small"
                onClick={() => setEditingId(null)}
              >
                Cancel
              </Button>
            </Box>
          ) : (
            <ListItemText
              primary={todo.text}
              sx={{
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
              }}
            />
          )}
        </ListItem>
      ))}
    </List>
  );
}

export default TodoList;