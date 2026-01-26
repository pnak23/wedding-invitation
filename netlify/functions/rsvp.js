const { Pool } = require("pg");
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Neon
});

export async function handler(event) {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };

  try {
    const data = JSON.parse(event.body);
    await pool.query(
      `INSERT INTO rsvp 
      (full_name, email, phone, attendance, guests, device, location, submitted_at)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        data.fullName,
        data.email,
        data.phone,
        data.attendance,
        data.guests,
        JSON.stringify(data.device),
        JSON.stringify(data.location),
        data.submittedAt
      ]
    );

    return { statusCode: 200, body: JSON.stringify({ message: "RSVP submitted successfully" }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: "Database error" };
  }
}
