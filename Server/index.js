import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';
import axios from 'axios';
async function startServer() {
    const app = express();
    const server = new ApolloServer({
        typeDefs: `
            type User{
                id:ID!
                name:String!
                username:String!
                email:String!
                phone:String!
                website:String!
            }
            type Todo {
                id: ID!
                title: String!
                completed: Boolean
            }
            type Query {
                getTodos: [Todo]
                getAllUsers:[User]
                getUser(id:ID!): User
            }
        `,
        resolvers:{
            Query:{
                // getTodos:()=>[{id:'1',title:"Kya baat hai",completed:false}]
                getTodos:async ()=> (await axios.get("http://localhost:9000/todos")).data,
                getAllUsers:async()=>   (await axios.get(`http://localhost:9000/users`)).data,
                getUser:async(_parent,{id})=> (await axios.get(`http://localhost:9000/users/${id}`)).data
            }
        }
    });

    await server.start();

    app.use('/graphql', cors(), express.json(), expressMiddleware(server));
    app.listen(8000, () => console.log('Server started at 8000'));
}

startServer();