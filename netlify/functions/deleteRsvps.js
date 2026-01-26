const { neon } = require("@neondatabase/serverless");

const sql = neon(process.env.DATABASE_URL);

exports.handler = async (event) => {
  // Only allow POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method Not Allowed",
    };
  }

  try {
    const { id } = JSON.parse(event.body);

    if (!id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Missing RSVP id" }),
      };
    }

    await sql`
      DELETE FROM rsvp
      WHERE id = ${id}
    `;

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "RSVP deleted successfully" }),
    };
  } catch (err) {
    console.error("Delete RSVP error:", err);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Failed to delete RSVP",
        error: err.message,
      }),
    };
  }
};
