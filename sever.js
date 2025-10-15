import express from 'express';

const app = express();

app.listen(5001, () => {
    console.log("sever bắt đầu ở cổng 5001");
})