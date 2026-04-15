import Workspace from "../models/workspaceModel.js";

export const isWorkspaceMember = (workspace, userId) => {
  return workspace.members.some((m) => m.user.toString() === userId.toString());
};

export const isWorkspaceAdminOrOwner = (workspace, userId) => {
  const member = workspace.members.find(
    (m) => m.user.toString() === userId.toString(),
  );

  if (!member) return false;

  return ["owner", "admin"].includes(member.role);
};
