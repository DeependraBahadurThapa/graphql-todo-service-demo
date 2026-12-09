import config  from "./config/serverConfig";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./typedefs";
import resolvers from "./resolvers";
import { connectDB } from "./config/dbConfig";

const server = new ApolloServer({
  typeDefs: typeDefs,
  resolvers: resolvers,
});


const startServer = async (): Promise<void> => {
  const port = Number(config.PORT) || 4000;
  const dbUrl = config.DB_URL || "";

  await connectDB(dbUrl);

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // Apollo creates a standard Node.js http.createServer instance under the hood
  const { url } = await startStandaloneServer(server, {
    listen: { port },
  });

  console.log(`GraphQL server ready at ${url}`);
};

startServer().catch((err: unknown) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});