import "dotenv/config";
import connectDB from "./config/db.js";
import app from "./app.js";
import { cleanupExpiredFiles } from "./controllers/fileController.js";

const PORT = process.env.PORT || 5000;
const CLEANUP_INTERVAL_MS = 15 * 60 * 1000;  

await connectDB();

 
cleanupExpiredFiles().catch((err) => {
  console.error("Initial cleanup failed:", err.message);
});

setInterval(() => {
  cleanupExpiredFiles().catch((err) => {
    console.error("Scheduled cleanup failed:", err.message);
  });
}, CLEANUP_INTERVAL_MS);



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});