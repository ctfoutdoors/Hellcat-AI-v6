import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL environment variable is required");
  process.exit(1);
}

const db = drizzle(DATABASE_URL);

async function seedData() {
  console.log("Starting data seeding...");

  try {
    const connection = await mysql.createConnection(DATABASE_URL);

    // Seed sample companies
    console.log("Seeding companies...");
    await connection.execute(`
      INSERT INTO companies (name, domain, industry, size, location, description, website, createdAt, updatedAt)
      VALUES 
        ('TechCorp Solutions', 'techcorp.example.com', 'Technology', '500-1000', 'San Francisco, CA', 'Leading enterprise software provider', 'https://techcorp.example.com', NOW(), NOW()),
        ('DataFlow Analytics', 'dataflow.example.com', 'Data Analytics', '100-500', 'New York, NY', 'Advanced analytics and BI platform', 'https://dataflow.example.com', NOW(), NOW()),
        ('CloudScale Systems', 'cloudscale.example.com', 'Cloud Infrastructure', '1000+', 'Seattle, WA', 'Enterprise cloud solutions', 'https://cloudscale.example.com', NOW(), NOW())
      ON DUPLICATE KEY UPDATE name=name
    `);

    // Seed sample people
    console.log("Seeding people...");
    await connection.execute(`
      INSERT INTO people (name, currentTitle, location, bio, createdAt, updatedAt)
      VALUES 
        ('John Smith', 'VP of Sales', 'San Francisco, CA', 'Experienced sales leader with 15+ years in enterprise software', NOW(), NOW()),
        ('Sarah Johnson', 'Chief Technology Officer', 'New York, NY', 'Technology executive specializing in data platforms', NOW(), NOW()),
        ('Michael Chen', 'Director of Business Development', 'Seattle, WA', 'Strategic partnerships and growth expert', NOW(), NOW())
      ON DUPLICATE KEY UPDATE name=name
    `);

    // Seed sample competitors
    console.log("Seeding competitors...");
    await connection.execute(`
      INSERT INTO competitors (name, website, monitoringEnabled, monitoringFrequency, priority, createdAt, updatedAt)
      VALUES 
        ('CompetitorA', 'https://competitora.example.com', 1, 'daily', 'high', NOW(), NOW()),
        ('CompetitorB', 'https://competitorb.example.com', 1, 'weekly', 'medium', NOW(), NOW())
      ON DUPLICATE KEY UPDATE name=name
    `);

    // Seed sample web sources
    console.log("Seeding web sources...");
    await connection.execute(`
      INSERT INTO web_sources (name, url, type, enabled, createdAt, updatedAt)
      VALUES 
        ('LinkedIn Sales Navigator', 'https://linkedin.com', 'lead_source', 1, NOW(), NOW()),
        ('TechCrunch', 'https://techcrunch.com', 'news', 1, NOW(), NOW()),
        ('Crunchbase', 'https://crunchbase.com', 'lead_source', 1, NOW(), NOW())
      ON DUPLICATE KEY UPDATE name=name
    `);

    await connection.end();
    console.log("Data seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
}

seedData();
