import express from 'express';
import authRoutes from './routes/authRouts';
import adminRoutes from './routes/adminRoutes';
import cors from 'cors';
import bodyParser from "body-parser";
import postRoutes from './routes/postRoutes';
import feedRoutes from './routes/feed.routes';
import MuseumRoutes  from  './routes/museumRoutes';
import QgameRouts from './routes/QgameRoutes';
import editProfileRoutes from "./routes/editProfileRouts";
import gameRoutes from "./routes/gameRouts";
import recommend from "./routes/recommendationRouts"
import imgRouter from "./routes/imgRouter"
import imageRouters from "./routes/imageRoutes";

const app = express();
app.use(cors({
    origin: 'http://localhost:3000', 
    credentials: true,
    exposedHeaders: "Authorization",
  }));

app.use(express.json());
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use("/posts", postRoutes);
app.use("/api", postRoutes);
app.use('/api/admin', adminRoutes);
app.use('/museum', MuseumRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api", feedRoutes); 
app.use("/editProfile", editProfileRoutes);
app.use("/game", gameRoutes);
app.use("/api", postRoutes); 
app.use("/questions",QgameRouts);
app.use("/model",recommend);
app.use("/image", imgRouter);
app.use("/images", imageRouters);

export default app;