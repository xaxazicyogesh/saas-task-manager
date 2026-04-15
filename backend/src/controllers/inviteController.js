import Invite from "../models/inviteModel.js";
import Workspace from "../models/workspaceModel.js";

// SEND INVITE
export const sendInvite = async (req, res) => {
  try {
    const { email, workspaceId, role } = req.body;

    const workspace = await Workspace.findById(workspaceId);

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    const invite = await Invite.create({
      email,
      workspace: workspaceId,
      role,
    });

    res.status(201).json(invite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
import User from "../models/User.js";
import Invite from "../models/inviteModel.js";
import Workspace from "../models/workspaceModel.js";

// ACCEPT INVITE
export const acceptInvite = async (req, res) => {
  try {
    const { inviteId } = req.body;

    const invite = await Invite.findById(inviteId);

    if (!invite || invite.status !== "pending") {
      return res.status(400).json({ message: "Invalid invite" });
    }

    const workspace = await Workspace.findById(invite.workspace);

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // add user to workspace
    workspace.members.push({
      user: req.user._id,
      role: invite.role,
    });

    await workspace.save();

    // update invite
    invite.status = "accepted";
    await invite.save();

    res.json({ message: "Invite accepted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
