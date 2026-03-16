import 'dotenv/config'
import { createApp } from './app'
import { connectDb } from './db'
import { env } from './env'

async function main() {
  await connectDb()
  const app = createApp()
  app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on port ${env.PORT}`)
  })
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err)
  process.exit(1)
})

