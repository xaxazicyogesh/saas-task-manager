import Workspace from "../models/workspaceModel.js";
import { getUserRole } from "../utils/roleCheck.js";

export const requireRole = (roles) => {
  return async (req, res, next) => {
    try {
      const { workspaceId } = req.body || req.query;

      const workspace = await Workspace.findById(workspaceId);

      if (!workspace) {
        return res.status(404).json({ message: "Workspace not found" });
      }

      const role = getUserRole(workspace, req.user._id);

      if (!roles.includes(role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      req.workspace = workspace;
      next();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
};
