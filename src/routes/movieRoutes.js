import express from 'express';

const router = express.Router();

router.get("/hello", (req, res) => {
    res.send({ 'message': 'Hello from movie routes!' });
});


export default router;