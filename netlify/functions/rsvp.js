import { Client } from "@neondatabase/serverless";

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const data = JSON.parse(event.body);

    // Connect to Neon
    const client = new Client({
      connectionString: process.env.DATABASE_URL
    });
    await client.connect();

    // Insert RSVP
    const result = await client.query(
      `INSERT INTO rsvp 
      (full_name, email, phone, attendance, guests, device, location, submitted_at)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING id`,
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

    await client.end();

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "RSVP submitted successfully", id: result.rows[0].id }),
    };
  } catch (err) {
    console.error("Database/Function error:", err);
    return { statusCode: 500, body: "Database error" };
  }
}
