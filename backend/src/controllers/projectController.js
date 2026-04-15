import Project from "../models/projectModel.js";
import Workspace from "../models/workspaceModel.js";
import { isWorkspaceMember } from "../utils/accessCheck.js";

// CREATE PROJECT
export const createProject = async (req, res) => {
  try {
    const { name, workspaceId } = req.body;

    const workspace = await Workspace.findById(workspaceId);

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    if (!isWorkspaceMember(workspace, req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    const project = await Project.create({
      name,
      workspace: workspaceId,
      createdBy: req.user._id,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE TASK (SECURE)
export const createTask = async (req, res) => {
  try {
    const { title, projectId } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const workspace = await Workspace.findById(project.workspace);

    if (!isWorkspaceMember(workspace, req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    const task = await Task.create({
      title,
      project: projectId,
      createdBy: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
