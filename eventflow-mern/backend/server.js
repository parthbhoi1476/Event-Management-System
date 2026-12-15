import app from "./app.js";
import { testConnection } from "./config/db.js";

const PORT = process.env.PORT || 5000;
await testConnection();
app.listen(PORT, () => console.log(`EventFlow API listening on port ${PORT}`));
