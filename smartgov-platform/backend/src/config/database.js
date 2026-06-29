import pkg from 'pg'
const { Pool } = pkg

const pool = new Pool({
  user: process.env.POSTGRES_USER || 'smartgov',
  password: process.env.POSTGRES_PASSWORD || 'smartgov',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: process.env.POSTGRES_PORT || 5432,
  database: process.env.POSTGRES_DB || 'smartgov',
})

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err)
})

export default pool
