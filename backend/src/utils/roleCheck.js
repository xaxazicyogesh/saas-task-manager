export const getUserRole = (workspace, userId) => {
  const member = workspace.members.find(
    (m) => m.user.toString() === userId.toString(),
  );

  return member ? member.role : null;
};
