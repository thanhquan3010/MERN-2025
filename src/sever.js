import express, {
    response
} from 'express';
import tasksRouter from './routes/tasksRouters.js';

const app = express();

app.use("/api/tasks", tasksRouter);

app.listen(5001, () => {
    console.log("sever bắt đầu ở cổng 5001");
})