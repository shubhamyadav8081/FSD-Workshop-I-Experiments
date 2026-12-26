

\# Experiment 04: Building a Basic GraphQL API



\## Aim

To create a basic GraphQL API using GraphQL with Express integration.



\## Objectives

1\. Understand GraphQL schema, type, query and resolver.

2\. Create a GraphQL endpoint using Express.

3\. Execute a query and interpret the JSON response.



\## Software Requirements

\- Node.js

\- Express

\- GraphQL

\- express-graphql

\- Web Browser



\## Procedure

1\. Create the Experiment-04-GraphQL-API folder.

2\. Initialize the Node.js project using `npm init -y`.

3\. Set `"type": "module"` in package.json.

4\. Install Express, GraphQL and express-graphql.

5\. Create the server.js file.

6\. Define the Student type and Query type.

7\. Create sample student records.

8\. Define resolver functions.

9\. Attach GraphQL middleware to `/graphql`.

10\. Start the server using `node server.js`.

11\. Open `http://localhost:4000/graphql`.

12\. Execute the GraphQL query and verify the JSON response.



\## GraphQL Query

```graphql

query {

&#x20; students {

&#x20;   id

&#x20;   name

&#x20;   age

&#x20;   branch

&#x20; }

}

```



\## Result

The GraphQL API was successfully created using Express and GraphQL. The query returned two student records in JSON format with the requested fields.



\## Screenshot

The GraphiQL query and JSON response screenshot is saved as `Experiment-04.png`.



