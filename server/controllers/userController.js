import {
  getAllUsersService,
  getUserByIDService,
  loginService,
  registerService,
  updateUserRoleService,
  updateUserService,
} from "../services/userServices.js";

export const register = async (req, res) => {
  try {
    const data = await registerService(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const data = await loginService(req.body);
    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const data = await getAllUsersService(req.user.id);
    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const profile = async (req, res) => {
  try {
    const user = await getUserByIDService(req.user.id);
    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const data = await updateUserService(req.user.id, req.body);
    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const userId = req.params.id;
    const { role } = req.body;

    // Only admins can change roles
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Only admins can update user roles" });
    }

    const updatedUser = await updateUserRoleService(userId, role);

    res.status(200).json({
      message: "User role updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// export const updateRole = async (req, res) => {
//   try {
//     const { userId, newRole } = req.body;
//     const data = await updateRoleService(userId, newRole);
//     res.status(200).json(data);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };
