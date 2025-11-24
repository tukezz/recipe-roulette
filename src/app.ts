import express from "express";
import cors from "cors";
import recipesRouter from "./routes/recipes.route";
import path from "path";
import { fileURLToPath } from 'url';
import { globalErrorHandler, notFoundHandler } from "./middlewares/errorHandler";
import { requestLogger, rateLimiter } from "./middlewares/request.middleware";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(cors())

app.use(express.json({ limit: "10mb" }))

app.use(express.urlencoded({ extended: true }))

app.use(requestLogger)

app.use(rateLimiter(100, 15 * 60 * 1000))

app.use("/api/recipes", recipesRouter)

app.use(express.static(path.join(__dirname, "..", "frontend")))

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"))
})

app.use(notFoundHandler)

app.use(globalErrorHandler)

export default app