import pg from "pg";
const { Pool } = pg;

const pool = new Pool({
  connectionString: "postgres://postgres:Sahil%402004@localhost:5432/postgres",
});

pool.on("connect", () => {
  console.log("PostgreSQL is connected");
});

export default pool;
