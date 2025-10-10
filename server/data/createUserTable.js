import pool from "../config/DBconfig.js";

const createTables = async () => {
  const userTable = `
    CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(100) NOT NULL,
      role VARCHAR(20) DEFAULT 'user',
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;

  const productTable = `
    CREATE TABLE IF NOT EXISTS products(
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      info TEXT NOT NULL,
      imgUrl VARCHAR(255),
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;

  const messageTable = `
    CREATE TABLE IF NOT EXISTS messages(
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      email VARCHAR(100) NOT NULL,
      subject VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      reply TEXT,
      userId INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;

  try {
    await pool.query(userTable);
    await pool.query(productTable);
    await pool.query(messageTable);
    console.log("✅ All tables created successfully");
  } catch (error) {
    console.error("❌ Error creating tables:", error);
  }
};

export default createTables;
