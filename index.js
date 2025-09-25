import express from "express"
import connectDb from "./config/db.js"
import taskRouter from "./routes/taskRoutes.js"

const app = express()
connectDb()

app.use(express.json())


app.use("/api",taskRouter)



const PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


