import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';

const PORT = Number(process.env.PORT) || 4000;

const students = [
  { id: '1', name: 'Aarav Sharma', age: 20, course: 'B.Tech CSE' },
  { id: '2', name: 'Diya Patel', age: 21, course: 'B.Tech IT' }
];

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, course: String!): Student!
  }
`);

const rootValue = {
  hello: () => 'Hello from GraphQL API!',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
  addStudent: ({ name, age, course }) => {
    const newStudent = {
      id: String(students.length + 1),
      name,
      age,
      course
    };
    students.push(newStudent);
    return newStudent;
  }
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});
