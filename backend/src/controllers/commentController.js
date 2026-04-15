import Comment from "../models/commentModel.js";
import Task from "../models/taskModel.js";
import Project from "../models/projectModel.js";
import Workspace from "../models/workspaceModel.js";
import { isWorkspaceMember } from "../utils/accessCheck.js";

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { taskId, text } = req.body;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const project = await Project.findById(task.project);
    const workspace = await Workspace.findById(project.workspace);

    if (!isWorkspaceMember(workspace, req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    const comment = await Comment.create({
      text,
      task: taskId,
      user: req.user._id,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getComments = async (req, res) => {
  try {
    const { taskId } = req.params;

    const comments = await Comment.find({ task: taskId })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
