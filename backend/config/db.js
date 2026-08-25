const mongoose = require('mongoose')
const dns = require('dns')

// Hotspot/mobile DNS servers often don't support SRV records.
// Force Node.js to use Google DNS for SRV resolution.
dns.setServers(['8.8.8.8', '8.8.4.4'])

const DB_NAME = 'portfolio'

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI

    // Ensure the URI targets the portfolio database.
    // Strip any trailing query params, append /portfolio if no path exists after host.
    const hasDBName = /mongodb\.net\/[a-zA-Z0-9_-]+/.test(uri) ||
                      /mongodb\.net\/\?/.test(uri) === false && /mongodb\.net\/[^?]+/.test(uri)

    if (!hasDBName) {
      // Insert database name before query string
      if (uri.includes('?')) {
        uri = uri.replace('?', `/${DB_NAME}?`)
      } else {
        uri = `${uri}/${DB_NAME}`
      }
    }

    const conn = await mongoose.connect(uri)
    console.log(`MongoDB connected: ${conn.connection.host}`)
    console.log(`Database: ${conn.connection.name}`)
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`)
    process.exit(1)
  }
}

module.exports = connectDB
