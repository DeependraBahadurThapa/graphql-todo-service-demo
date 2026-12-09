import TodoRepository from "../repository/todoRepository";
import TodoService from "../services/todoService";

const todoService = new TodoService(new TodoRepository());

interface AddTodoArgs {
  title: string;
}

const resolvers = {
  Query: {
    health: (): string => "OK",
    getTodos: async () => {
      return await todoService.getAll();
    },
  },
  Mutation: {
    addTodo: async (_parent: unknown, { title }: AddTodoArgs) => {
      const normalizedTitle = title.trim();
      if (!normalizedTitle) {
        throw new Error("Todo title cannot be empty");
      }

      return await todoService.create(normalizedTitle);
    },
  },
};

export default resolvers;