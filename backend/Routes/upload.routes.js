import express from "express";
import multer from "multer";

import {handleUpload}  from "../Controllers/upload.controllers.js"

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer ({storage});

router.post("/", upload.single("file"), handleUpload);

export default router;