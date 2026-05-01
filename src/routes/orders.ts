import { Router } from "express";
import { OrderController } from "../controllers/orderController";

const router = Router();

// Create new order
router.post("/", OrderController.createOrder);

// Get order by ID
router.get("/:id", OrderController.getOrder);

// Get merchant's orders
router.get("/merchant/:merchantId", OrderController.getMerchantOrders);

// Get buyer's orders
router.get("/buyer/:buyerAddress", OrderController.getBuyerOrders);

// Get pending orders
router.get("/status/pending", OrderController.getPendingOrders);

// Update order status
router.patch("/:id/status", OrderController.updateOrderStatus);

export default router;
