import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const mockTodos = [
  { id: '1', title: 'Read GraphQL docs', completed: false },
  { id: '2', title: 'Set up Apollo Server', completed: true },
  { id: '3', title: 'Add typeDefs and resolvers', completed: false },
  { id: '4', title: 'Write sample query', completed: true },
  { id: '5', title: 'Test getTodos endpoint', completed: false },
  { id: '6', title: 'Enable CORS', completed: true },
  { id: '7', title: 'Add JSON body parsing', completed: true },
  { id: '8', title: 'Log requests for debugging', completed: false },
  { id: '9', title: 'Deploy to dev', completed: false },
  { id: '10', title: 'Document API usage', completed: false }
];

app.get('/todos', (_req, res) => {
  res.json(mockTodos);
});


const PORT = 9000;
app.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
});
