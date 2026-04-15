import Workspace from "../models/workspaceModel.js";

// CREATE WORKSPACE
export const createWorkspace = async (req, res) => {
  try {
    const { name } = req.body;

    const workspace = await Workspace.create({
      name,
      owner: req.user._id,
      members: [
        {
          user: req.user._id,
          role: "owner",
        },
      ],
    });

    res.status(201).json(workspace);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET MY WORKSPACES
export const getWorkspaces = async (req, res) => {
  try {
    const workspaces = await Workspace.find({
      members: req.user._id,
    });

    res.json(workspaces);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// JOIN WORKSPACE (DEFAULT MEMBER ROLE)
export const joinWorkspace = async (req, res) => {
  try {
    const { workspaceId } = req.body;

    const workspace = await Workspace.findById(workspaceId);

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    const alreadyMember = workspace.members.some(
      (m) => m.user.toString() === req.user._id.toString(),
    );

    if (!alreadyMember) {
      workspace.members.push({
        user: req.user._id,
        role: "member",
      });

      await workspace.save();
    }

    res.json(workspace);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
