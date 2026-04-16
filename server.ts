import express,{Request, Response, Router} from 'express';
import userRoutes from './routes/userRoutes.js';
import cookieParser from 'cookie-parser';

const PORT = 5500;
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser())
app.use("/user", userRoutes)

app.listen(PORT, ()=>console.log(`Server running on PORT: ${PORT}`));

