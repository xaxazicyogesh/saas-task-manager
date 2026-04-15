import Project from "../models/projectModel.js";
import Workspace from "../models/workspaceModel.js";

// CREATE PROJECT
export const createProject = async (req, res) => {
  try {
    const { name, workspaceId } = req.body;

    // check workspace exists
    const workspace = await Workspace.findById(workspaceId);

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // check user belongs to workspace
    if (!workspace.members.includes(req.user._id)) {
      return res.status(403).json({ message: "Not allowed" });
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

// GET PROJECTS OF WORKSPACE
export const getProjects = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const projects = await Project.find({ workspace: workspaceId });

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
