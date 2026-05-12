const uuid = require("uuid")
const { read_file, write_file } = require("../fs/file-manager")

//>>>>>>get all todos
const getAllTodos = async (req, res) => {
    try {
        const todos = read_file("todos.json")
        res.status(200).json(todos)
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

//>>>>>>get one todo
const getOneTodo = async (req, res) => {
    try {
        const { id } = req.params
        const todos = read_file("todos.json")

        const foundedTodo = todos.find((pro) => pro.id == id)

        if (!foundedTodo) {
            return res.status(404).json({
                message: "todo not found"
            })
        }

        res.status(200).json(foundedTodo)

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const addTodo = async (req, res) => {
    try {
        const { todo, is_completed } = req.body
        const todos = read_file("todos.json")

        todos.push({
            id: uuid.v4(),
            todo,
            is_completed
        })

        write_file("todos.json", todos)

        res.status(201).json({
            message: "Added new todo"
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const updateTodo = async (req, res) => {
    try {
        const { id } = req.params
        const { todo, is_completed } = req.body
        const todos = read_file("todos.json")

        const foundedTodo = todos.find((pro) => pro.id == id)

        if (!foundedTodo) {
            return res.status(404).json({
                message: "todo not found"
            })
        }

        todos.forEach(tod => {
            if (tod.id === id) {
                tod.todo = todo ? todo : tod.todo
                tod.is_completed = typeof is_completed === "boolean" ? is_completed : tod.is_completed
            }

        });

        write_file("todos.json", todos)

        res.status(200).json({
            message: "Updated todo"
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params
        const todos = read_file("todos.json")

        const foundedTodo = todos.find((pro) => pro.id == id)

        if (!foundedTodo) {
            return res.status(404).json({
                message: "todo not found"
            })
        }

        todos.forEach((tod, idx) => {
            if (tod.id === id) {
                todos.splice(idx, 1)
            }

        });

        write_file("todos.json", todos)

        res.status(200).json({
            message: "deleted todo"
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const toggleTodoStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const todos = read_file("todos.json");

        const foundedTodo = todos.find((pro) => pro.id == id);

        if (!foundedTodo) {
            return res.status(404).json({
                message: "todo not found"
            });
        }

        todos.forEach(tod => {
            if (tod.id == id) {
                tod.is_completed = !tod.is_completed;
            }
        });

        write_file("todos.json", todos);

        res.status(200).json({
            message: "Todo status toggled",
            current_status: foundedTodo.is_completed
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const countCompletedTodos = async (req, res) => {
    try {
        const todos = read_file("todos.json");

        const completedCount = todos.filter(todo => todo.is_completed === true).length;

        res.status(200).json({
            completed_todos: completedCount
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const clearCompletedTodos = async (req, res) => {
    try {
        const todos = read_file("todos.json");

        const remainingTodos = todos.filter(todo => todo.is_completed === false);

        write_file("todos.json", remainingTodos);

        res.status(200).json({
            message: "All completed todos have been deleted",
            remaining_count: remainingTodos.length
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllTodos,
    getOneTodo,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodoStatus,
    countCompletedTodos,
    clearCompletedTodos
}