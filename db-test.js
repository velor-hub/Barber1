import pkg from 'pg';
const { Client } = pkg;
import dotenv from 'dotenv';

dotenv.config();

const client = new Client({
  connectionString: process.env.DATABASE_URL
});

client.connect()
  .then(() => {
    console.log("✅ DB OK");
    return client.end();
  })
  .catch(err => {
    console.error("❌ DB connection failed", err);
  });
