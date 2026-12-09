import TodoRepository from "../repository/todoRepository";

class TodoService {
  constructor(private readonly todoRepository: TodoRepository) {}

  async getAll() {
    return await this.todoRepository.getAll();
  }

  async create(title: String) {
    return await this.todoRepository.create(title);
  }
}

export default TodoService;
