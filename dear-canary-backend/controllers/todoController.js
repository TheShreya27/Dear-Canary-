import Todo from "../models/Todo.js";

// @desc    Create a new todo
// @route   POST /api/todos
// @access  Private
export const createTodo = async (req, res) => {
  try {
    const { title, description, category, dueDate } = req.body;

    const todo = await Todo.create({
      user: req.user._id,
      title,
      description,
      category,
      dueDate,
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all todos for the authenticated user
// @route   GET /api/todos
// @access  Private
export const getTodos = async (req, res) => {
  try {
    const filter = { user: req.user._id };

    if (req.query.completed !== undefined) {
      filter.completed = req.query.completed === "true";
    }

    const todos = await Todo.find(filter).sort({ createdAt: -1 });

    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a todo
// @route   PATCH /api/todos/:id
// @access  Private
export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this todo" });
    }

    const { title, description, category, completed, dueDate } = req.body;

    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (category !== undefined) todo.category = category;
    if (completed !== undefined) todo.completed = completed;
    if (dueDate !== undefined) todo.dueDate = dueDate;

    const updatedTodo = await todo.save();

    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
// @access  Private
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this todo" });
    }

    await todo.deleteOne();

    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
