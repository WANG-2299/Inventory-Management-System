import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRouter from "./routes/books.routes.js";
import i18next from "i18next"
import backend from "i18next-fs-backend"
import middleware from "i18next-http-middleware";

dotenv.config();

i18next
    .use(backend)
    .use(middleware.LanguageDetector)
    .init({
        fallbackLng: "en",
        backend: {
            loadPath: "locales/{{lng}}.json"
        }
    })

const app = express();
const PORT = 3000;

app.use(middleware.handle(i18next))

app.use(express.json()); // reads incoming JSON，puts it into req.body

app.use("/books", bookRouter);



// connect DB first, then start server
const connectionStr = process.env.CONNECTION_STRING;
mongoose.connect(connectionStr)
    .then(() => console.log("Connected to Mongo Database"))
    .catch((error) => console.log(error))

app.listen(PORT, ()=>{
    console.log(`App listening on Port ${PORT}`)
})


