import pool from "../config/DBconfig.js";

// ✅ Create new message
export const createMessageService = async ({ name, email, subject, message, userId }) => {
  if (!name || !email || !subject || !message || !userId) {
    throw new Error("All fields are required");
  }

  const query = `
    INSERT INTO messages (name, email, subject, message, userId)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;
  const values = [name, email, subject, message, userId];

  const result = await pool.query(query, values);
  return result.rows[0];
};

// ✅ Fetch all messages (for Admin)
export const getAllMessagesService = async () => {
  const query = `SELECT * FROM messages ORDER BY created_at DESC;`;
  const result = await pool.query(query);
  return result.rows;
};

// ✅ Update reply field (send admin reply)
export const sendReplyService = async (id, reply) => {
  if (!reply) throw new Error("Reply cannot be empty");

  const query = `
    UPDATE messages
    SET reply = $1
    WHERE id = $2
    RETURNING *;
  `;
  const values = [reply, id];

  const result = await pool.query(query, values);

  if (result.rows.length === 0) {
    throw new Error("Message not found");
  }

  return result.rows[0];
};

export const getMessagesByUserService = async (userId) => {
  const query = `
    SELECT * FROM messages
    WHERE userId = $1
    ORDER BY created_at DESC;
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};