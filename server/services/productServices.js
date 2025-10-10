import pool from "../config/DBconfig.js";

export const addProductService = async ({ name, info, imgUrl }) => {
  const result = await pool.query(
    `INSERT INTO products (name, info, imgUrl)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [name, info, imgUrl]
  );
  return result.rows[0];
};

export const getAllProductsService = async () => {
  const result = await pool.query("SELECT * FROM products ORDER BY created_at DESC");
  return result.rows;
};

export const getProductByIDService = async (id) => {
  const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
  return result.rows[0];
};