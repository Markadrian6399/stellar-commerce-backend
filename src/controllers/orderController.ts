import { Request, Response } from "express";
import { OrderModel } from "../models/Order";
import { logger } from "../utils/logger";

export class OrderController {
  static async createOrder(req: Request, res: Response) {
    try {
      const order = await OrderModel.create(req.body);
      logger.info("Order created", { orderId: order.id });
      res.status(201).json(order);
    } catch (error) {
      logger.error("Failed to create order", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  }

  static async getOrder(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await OrderModel.findById(id);
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }

      res.json(order);
    } catch (error) {
      logger.error("Failed to fetch order", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  }

  static async getMerchantOrders(req: Request, res: Response) {
    try {
      const { merchantId } = req.params;
      const orders = await OrderModel.findByMerchant(merchantId);
      res.json(orders);
    } catch (error) {
      logger.error("Failed to fetch merchant orders", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  }

  static async getBuyerOrders(req: Request, res: Response) {
    try {
      const { buyerAddress } = req.params;
      const orders = await OrderModel.findByBuyer(buyerAddress);
      res.json(orders);
    } catch (error) {
      logger.error("Failed to fetch buyer orders", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  }

  static async updateOrderStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status, txHash } = req.body;
      
      const order = await OrderModel.updateStatus(id, status, txHash);
      logger.info("Order status updated", { orderId: id, status });
      res.json(order);
    } catch (error) {
      logger.error("Failed to update order status", error);
      res.status(500).json({ error: "Failed to update order" });
    }
  }

  static async getPendingOrders(req: Request, res: Response) {
    try {
      const orders = await OrderModel.getPendingOrders();
      res.json(orders);
    } catch (error) {
      logger.error("Failed to fetch pending orders", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  }
}
