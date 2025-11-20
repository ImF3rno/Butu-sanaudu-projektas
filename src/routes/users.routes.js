import express from "express";
import * as users from "../controllers/users.controller.js";

const router = express.Router();

router.get("/", users.list);
router.get("/:id", users.getById);
router.post("/", users.create);
router.put("/:id", users.update);
router.delete("/:id", users.remove);

export default router;
