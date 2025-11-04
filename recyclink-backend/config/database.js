import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // These options are no longer needed in Mongoose 6+
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    })

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`)
    console.log(`📦 Database: ${conn.connection.name}`)
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`)
    
    // Fallback message if MongoDB is not available
    console.log('⚠️  Running without database - using in-memory storage')
    console.log('💡 To use MongoDB:')
    console.log('   1. Install MongoDB locally or use MongoDB Atlas')
    console.log('   2. Update MONGODB_URI in .env file')
    console.log('   3. Restart the server')
    
    // Don't exit the process - allow server to run without DB
    return false
  }
}

export default connectDB
