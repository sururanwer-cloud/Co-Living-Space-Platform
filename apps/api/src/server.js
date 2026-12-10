import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import app from "./app.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const port = Number(process.env.PORT) || 4000;

app.listen(port, () => {
  console.log(`Co-Living API listening on http://localhost:${port}`);
});
