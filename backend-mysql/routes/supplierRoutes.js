import { Router } from "express";
import { create, getAll, updateSupplier, deleteSupplier } from "../controllers/supplierController.js";
const router = Router();
router.post("/", create);
router.get("/", getAll);
router.put("/:supplier_code", updateSupplier);
router.delete("/:supplier_code", deleteSupplier);
export default router;
