const { Router } = require("express")
const {
  getAllTodos,
  getOneTodo,
  addTodo,
  updateTodo,
  deleteTodo,
  toggleTodoStatus,
  countCompletedTodos,
  clearCompletedTodos
} = require("../controller/todos.controller")

const todoRouter = Router()

todoRouter.get("/get_all_todos", getAllTodos)
todoRouter.get("/get_one_todo/:id", getOneTodo)
todoRouter.post("/add_todo", addTodo)
todoRouter.put("/update_todo/:id", updateTodo)
todoRouter.delete("/delete_todo/:id", deleteTodo)
todoRouter.patch("/toggle_status/:id", toggleTodoStatus)
todoRouter.get("/count_completed", countCompletedTodos)
todoRouter.delete("/clear_completed", clearCompletedTodos)

module.exports = todoRouter