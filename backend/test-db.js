// test-db.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Step 1: check ke .env se URI mil bhi raha hai ya nahi
if (!process.env.MONGO_URI) {
  console.log("❌ MONGO_URI undefined hai — .env file nahi mili ya key ka naam galat hai");
  process.exit(1);
}

// password chhupa ke URI print karta hai (taake confirm ho sahi load hua)
console.log("🔍 URI loaded:", process.env.MONGO_URI.replace(/:([^:@]+)@/, ":****@"));
console.log("⏳ Connecting...");

mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000, // 5 sec baad hang ke bajaye real error dega
  })
  .then(() => {
    console.log("✅ Connected successfully!");
    console.log("   Database:", mongoose.connection.name);
    console.log("   Host:", mongoose.connection.host);
    process.exit(0);
  })
  .catch((err) => {
    console.log("❌ Connection FAILED");
    console.log("   Error name:", err.name);
    console.log("   Message:", err.message);
    process.exit(1);
  });