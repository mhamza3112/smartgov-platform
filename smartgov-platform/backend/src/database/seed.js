import pool from '../config/database.js'
import logger from '../utils/logger.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function seedDatabase() {
  const client = await pool.connect()

  try {
    logger.info('Starting database seeding...')

    // Read seed.sql
    const seedPath = path.join(__dirname, 'seed.sql')
    if (!fs.existsSync(seedPath)) {
      logger.info('No seed.sql file found')
      return
    }

    const sql = fs.readFileSync(seedPath, 'utf8')

    logger.info('Running seed script...')
    await client.query(sql)
    logger.info('✅ Database seeding completed successfully')
  } catch (error) {
    logger.error('❌ Seeding failed:', error)
    process.exit(1)
  } finally {
    client.release()
    await pool.end()
  }
}

seedDatabase()
