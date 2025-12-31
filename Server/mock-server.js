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

const mockUsers = [
  {
    id: '1',
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'leanne@example.com',
    phone: '1-770-736-8031',
    website: 'leanne.dev',
  },
  {
    id: '2',
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'ervin@example.com',
    phone: '010-692-6593',
    website: 'ervin.io',
  },
  {
    id: '3',
    name: 'Clementine Bauch',
    username: 'Samantha',
    email: 'clementine@example.com',
    phone: '1-463-123-4447',
    website: 'clementine.dev',
  },
  {
    id: '4',
    name: 'Patricia Lebsack',
    username: 'Karianne',
    email: 'patricia@example.com',
    phone: '493-170-9623',
    website: 'patricia.org',
  },
  {
    id: '5',
    name: 'Chelsey Dietrich',
    username: 'Kamren',
    email: 'chelsey@example.com',
    phone: '(254)954-1289',
    website: 'chelsey.app',
  },
];

app.get('/todos', (_req, res) => {
  res.json(mockTodos);
});

app.get('/users',(_req,res)=>{
    res.json(mockUsers);
});

app.get('/users/:id', (req, res) => {
  const user = mockUsers.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.json(user);
});

const PORT = 9000;
app.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
});
