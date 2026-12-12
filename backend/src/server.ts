import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 4000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// 1. Health check endpoint
app.get("/api/health", async (_req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS server_time");
    res.json({ ok: true, serverTime: result.rows[0].server_time });
  } catch (err) {
    console.error("Database connection error:", err);
    res.status(500).json({ ok: false, error: "Database connection failed" });
  }
});

// 2. Fetch all portfolio items from PostgreSQL
app.get("/api/portfolio", async (_req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        id,
        view_count::int AS "viewCount",
        service_price::float8 AS "servicePrice",
        completion_score AS "performanceScore",
        TRIM(item_code) AS "itemCode",
        title,
        description,
        is_available AS "isAvailable",
        published_date::text AS "publishedDate",
        demo_slot::text AS "demoSlot",
        last_updated::text AS "lastUpdated",
        created_at::text AS "createdAt",
        public_uuid::text AS "publicUuid",
        COALESCE(metadata, '{}'::jsonb) AS "metadata",
        COALESCE(tech_stack, '{}'::text[]) AS "techStack"
      FROM portfolio_items
      ORDER BY id ASC
    `);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching portfolio items:", err);
    res.status(500).json({ error: "Failed to load portfolio items" });
  }
});

// 3. Admin login endpoint
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body as {
    username?: string;
    password?: string;
  };

  const validUser = process.env.ADMIN_USERNAME || "christo";
  const validPass = process.env.ADMIN_PASSWORD || "ChangeMe123!";

  if (username === validUser && password === validPass) {
    return res.json({
      authenticated: true,
      user: username,
      token: "christo-admin-session-token",
    });
  }

  return res.status(401).json({
    authenticated: false,
    message: "Invalid username or password",
  });
});

app.listen(port, () => {
  console.log(`Backend API running at http://localhost:${port}`);
});