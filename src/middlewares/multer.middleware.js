import multer from "multer";
import fs from "fs";
import path from "path";

const storage = multer.memoryStorage()

export const upload = multer({
    storage,
    limits:{ fileSize: 1024 * 1024 * 50 },
})