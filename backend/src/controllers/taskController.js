import Task from "../models/taskModel.js";
import Project from "../models/projectModel.js";

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const { title, description, projectId, assignedTo, priority, dueDate } =
      req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const task = await Task.create({
      title,
      description,
      project: projectId,
      assignedTo,
      priority,
      dueDate,
      createdBy: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET TASKS (WITH FILTERS)
export const getTasks = async (req, res) => {
  try {
    const {
      projectId,
      status,
      priority,
      page = 1,
      limit = 10,
      search,
      sort = "newest",
    } = req.query;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const workspace = await Workspace.findById(project.workspace);

    if (!isWorkspaceMember(workspace, req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    //FILTER
    let filter = { project: projectId };

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    //  SEARCH (title search)
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    // SORTING
    let sortOption = {};

    if (sort === "newest") sortOption.createdAt = -1;
    if (sort === "oldest") sortOption.createdAt = 1;
    if (sort === "priority") sortOption.priority = -1;

    // PAGINATION
    const skip = (page - 1) * limit;

    const tasks = await Task.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    // total count for frontend pagination
    const total = await Task.countDocuments(filter);

    res.json({
      tasks,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = status;
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
