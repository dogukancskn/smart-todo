import {
  Container,
  Typography,
  CssBaseline,
  Card,
  CardContent
} from "@mui/material";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";


function App() {

  return (
    <>

      <CssBaseline />
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Card elevation={3}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Smart Todo
            </Typography>

            <TodoForm />
            <TodoList />

          </CardContent>
        </Card>
      </Container>
    </>
  )
}

export default App
