import { drizzle } from 'drizzle-orm/neon-serverless';
import { migrate } from 'drizzle-orm/neon-serverless/migrator';
import { Pool, neonConfig } from '@neondatabase/serverless';
import * as schema from '../shared/schema';
import ws from 'ws';

// This is needed for Neon serverless to work
neonConfig.webSocketConstructor = ws;

const runMigration = async () => {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not set');
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle({ client: pool, schema });

  console.log('Starting schema migration...');
  
  // Create tables if they don't exist
  try {
    await db.execute(/*sql*/`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE,
        first_name TEXT,
        last_name TEXT,
        profile_image_url TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        preferred_language TEXT DEFAULT 'en',
        phone_number TEXT,
        is_email_verified BOOLEAN DEFAULT false,
        is_phone_verified BOOLEAN DEFAULT false
      );

      CREATE TABLE IF NOT EXISTS email_subscriptions (
        id SERIAL PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id),
        subscribed_to_clinic_id INTEGER REFERENCES clinics(id),
        notification_type TEXT NOT NULL,
        frequency TEXT NOT NULL DEFAULT 'immediate',
        enabled BOOLEAN NOT NULL DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL,
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id),
        clinic_id INTEGER NOT NULL REFERENCES clinics(id),
        appointment_date TIMESTAMP NOT NULL,
        status TEXT NOT NULL DEFAULT 'scheduled',
        notes TEXT,
        provider_name TEXT,
        service_type TEXT,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL,
        updated_at TIMESTAMP DEFAULT NOW() NOT NULL,
        reminder_sent BOOLEAN DEFAULT false
      );
    `);
    console.log('Schema migration completed successfully');
  } catch (error) {
    console.error('Error during schema migration:', error);
  } finally {
    await pool.end();
  }
};

runMigration().catch(console.error);