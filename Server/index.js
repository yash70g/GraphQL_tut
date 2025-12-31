import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';

async function startServer() {
    const app = express();
    const server = new ApolloServer({
        typeDefs: `
            type Todo {
                id: ID!
                title: String!
                completed: Boolean
            }
            type Query {
                getTodos: [Todo]
            }
        `,
        resolvers: {
            Query: {
                getTodos: () => [],
            },
        },
        resolvers:{}
    });

    await server.start();

    app.use('/graphql', cors(), express.json(), expressMiddleware(server));
    app.listen(8000, () => console.log('Server started at 8000'));
}

startServer();