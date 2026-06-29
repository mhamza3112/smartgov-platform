import pool from '../config/database.js'
import logger from '../utils/logger.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function runMigrations() {
  const client = await pool.connect()

  try {
    logger.info('Starting database migrations...')

    // Read all SQL migration files
    const migrationsDir = path.join(__dirname, 'migrations')
    if (!fs.existsSync(migrationsDir)) {
      logger.info('No migrations directory found')
      return
    }

    const files = fs.readdirSync(migrationsDir).sort()

    for (const file of files) {
      if (file.endsWith('.sql')) {
        const filePath = path.join(migrationsDir, file)
        const sql = fs.readFileSync(filePath, 'utf8')

        logger.info(`Running migration: ${file}`)
        await client.query(sql)
        logger.info(`✅ Migration completed: ${file}`)
      }
    }

    logger.info('✅ All migrations completed successfully')
  } catch (error) {
    logger.error('❌ Migration failed:', error)
    process.exit(1)
  } finally {
    client.release()
    await pool.end()
  }
}

runMigrations()
