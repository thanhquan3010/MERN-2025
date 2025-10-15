import express from 'express';

const router = express.Router();


router.get("/", (req, res) => {
    res.status(200).send("Bạn có 1 việc làm");
})

router.post("/", (req, res) => {
    res.status(201).json({
        message: "Tạo công việc thành công"
    });
})

router.put("/:id", (req, res) => {
    res.status(200).json({
        message: "Cập nhật công việc thành công"
    });
})

router.delete("/:id", (req, res) => {
    res.status(200).json({
        message: "Xóa công việc thành công"
    });
})

export default router;