import pool from "../config/DBconfig.js";
import bcrypt from "bcryptjs";
import generateToken from "../helpers/jwtTokenGenerator.js";

export const registerService = async ({ name, email, password }) => {
  // Check if user exists
  const existingUserQuery = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );
  if (existingUserQuery.rows.length > 0) {
    throw new Error("Email already registered");
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Insert user
  const newUserQuery = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email`,
    [name, email, hashedPassword, "user"]
  );

  const newUser = newUserQuery.rows[0];
  const token = generateToken(newUser.id);

  return { user: newUser, token };
};

export const loginService = async ({ email, password }) => {
  const userQuery = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  const existingUser = userQuery.rows[0];

  if (!existingUser) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, existingUser.password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const user = {
    id: existingUser.id,
    name: existingUser.name,
    email: existingUser.email,
    role: existingUser.role,
  };

  const token = generateToken(existingUser.id);
  return { user, token };
};

export const getAllUsersService = async () => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id ASC");
    return result.rows;
  } catch (error) {
    throw new Error("Error fetching users: " + error.message);
  }
};

// //  Get user by ID
export const getUserByIDService = async (id) => {
  try {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    return result.rows[0];
  } catch (error) {
    throw new Error("Error fetching user by ID: " + error.message);
  }
};

// // Update user
export const updateUserService = async (id, updatedData) => {
  try {
    const { name, email, password } = updatedData;

    const result = await pool.query(
      `UPDATE users 
       SET name = COALESCE($1, name),
           email = COALESCE($2, email),
           password = COALESCE($3, password)
       WHERE id = $4
       RETURNING id, name, email, role`,
      [name ?? null, email ?? null, password ?? null, id]
    );

    return result.rows[0];
  } catch (error) {
    throw new Error("Error updating user: " + error.message);
  }
};

export const updateUserRoleService = async (id, newRole) => {
  try {
    const result = await pool.query(
      `UPDATE users 
       SET role = $1
       WHERE id = $2
       RETURNING id, name, email, role`,
      [newRole, id]
    );

    return result.rows[0];
  } catch (error) {
    throw new Error("Error updating user role: " + error.message);
  }
};

// //  Delete user
// export const deleteUserService = async (id) => {
//   try {
//     const result = await pool.query(
//       "DELETE FROM users WHERE id = $1 RETURNING *",
//       [id]
//     );
//     return result.rows[0];
//   } catch (error) {
//     throw new Error("Error deleting user: " + error.message);
//   }
// };
