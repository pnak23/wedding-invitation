const { Client } = require("@neondatabase/serverless"); // import Client

exports.handler = async function(event) {
  try {
    // Create a client
    const client = new Client({
      connectionString: process.env.DATABASE_URL
    });

    await client.connect(); // connect to the database

    // Test query
    const res = await client.query("SELECT 1 AS test");

    await client.end(); // disconnect

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Neon is working!", result: res.rows[0] }),
    };
  } catch (err) {
    console.error("Neon connection error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Could not connect to Neon", error: err.message }),
    };
  }
};
