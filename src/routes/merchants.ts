import { Router } from "express";
import { MerchantController } from "../controllers/merchantController";

const router = Router();

// Create new merchant
router.post("/", MerchantController.createMerchant);

// Get all merchants
router.get("/", MerchantController.getAllMerchants);

// Get merchant by ID
router.get("/:id", MerchantController.getMerchant);

// Get merchant by Stellar address
router.get("/address/:address", MerchantController.getMerchantByAddress);

export default router;
