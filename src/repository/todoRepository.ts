import Todo, { ITodo } from "../models/todo";

class TodoRepository {
  async getAll(): Promise<ITodo[]> {
    return await Todo.find();
  }

  async create(title: String): Promise<ITodo> {
    return await Todo.create({
      title,
      completed: false,
    });
  }
}

export default TodoRepository;
