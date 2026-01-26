const { neon } = require("@neondatabase/serverless");

exports.handler = async () => {
  try {
    const sql = neon(process.env.DATABASE_URL);

    const rows = await sql`
      SELECT *
      FROM rsvp
      ORDER BY submitted_at DESC
    `;

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(rows),
    };
  } catch (error) {
    console.error("DB ERROR:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Failed to fetch RSVPs",
        error: error.message,
      }),
    };
  }
};
