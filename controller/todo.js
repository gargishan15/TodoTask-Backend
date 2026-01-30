import Todo from "../models/Todo.js";

const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;

        const todo = new Todo({
            title,
            description,
            isCompleted: false,
            createdAt: new Date(),
            userId: req.user.id
        });
        await todo.save();
        res.json({message: "Todo created successfully", todo});
    } catch(err){
        res.json({message: "unable to create todo"});
    }
    console.log("USER FROM TOKEN 👉", req.user);

};

const getTodos = async(req, res) => {
    try{
        const todos = await Todo.find({userId: req.user.id});
        res.json({todos});
    } catch(err){
        res.json({message: "unable to fetch todos"});
    }
}

const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: "Unable to fetch todo" });
  }
};


const updateTodo = async (req, res) => {
  try {
    const { title, description, isCompleted } = req.body;

    const updateFields = {};

    if (title !== undefined) updateFields.title = title;
    if (description !== undefined) updateFields.description = description;
    if (isCompleted !== undefined)
      updateFields.isCompleted = isCompleted;

    const todo = await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        $set: updateFields,
      },
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: "Unable to update todo" });
  }
};



const deleteTodo = async(req, res) => {
    try{
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });
        if(!todo){
            return res.json({message: "Todo not found"});
        }
        res.json({message: "Todo deleted successfully"});
    } catch(err){
        res.json({message: "unable to delete todo"});
    }
}

export { createTodo, getTodos, getTodoById, updateTodo, deleteTodo };