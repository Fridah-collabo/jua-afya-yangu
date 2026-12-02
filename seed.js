import 'dotenv/config';
import fs from 'node:fs';
import pg from 'pg';

const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function seed() {
  const raw = JSON.parse(fs.readFileSync('diseases.json', 'utf8'));

  await pool.query(`
    CREATE TABLE IF NOT EXISTS conditions (
      no INTEGER PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      "group" TEXT NOT NULL,
      category TEXT NOT NULL,
      name_en TEXT NOT NULL,
      name_sw TEXT NOT NULL,
      about_sw TEXT NOT NULL,
      urgent BOOLEAN DEFAULT FALSE,
      data JSONB NOT NULL
    );
  `);

  for (const item of raw) {
    await pool.query(
      `
      INSERT INTO conditions (no, slug, "group", category, name_en, name_sw, about_sw, urgent, data)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      ON CONFLICT (no) DO UPDATE SET
        slug = EXCLUDED.slug,
        "group" = EXCLUDED."group",
        category = EXCLUDED.category,
        name_en = EXCLUDED.name_en,
        name_sw = EXCLUDED.name_sw,
        about_sw = EXCLUDED.about_sw,
        urgent = EXCLUDED.urgent,
        data = EXCLUDED.data;
      `,
      [
        item.no,
        item.slug,
        item.group,
        item.category,
        item.nameEn,
        item.nameSw,
        item.aboutSw,
        Boolean(item.urgent),
        JSON.stringify(item)
      ]
    );
  }

  console.log(`Seeded ${raw.length} conditions into Neon!`);
  await pool.end();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});