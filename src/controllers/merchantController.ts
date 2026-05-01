import { Request, Response } from "express";
import { MerchantModel } from "../models/Merchant";
import { logger } from "../utils/logger";

export class MerchantController {
  static async createMerchant(req: Request, res: Response) {
    try {
      const merchant = await MerchantModel.create(req.body);
      logger.info("Merchant created", { merchantId: merchant.id });
      res.status(201).json(merchant);
    } catch (error) {
      logger.error("Failed to create merchant", error);
      res.status(500).json({ error: "Failed to create merchant" });
    }
  }

  static async getMerchant(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const merchant = await MerchantModel.findById(id);
      
      if (!merchant) {
        return res.status(404).json({ error: "Merchant not found" });
      }

      res.json(merchant);
    } catch (error) {
      logger.error("Failed to fetch merchant", error);
      res.status(500).json({ error: "Failed to fetch merchant" });
    }
  }

  static async getMerchantByAddress(req: Request, res: Response) {
    try {
      const { address } = req.params;
      const merchant = await MerchantModel.findByAddress(address);
      
      if (!merchant) {
        return res.status(404).json({ error: "Merchant not found" });
      }

      res.json(merchant);
    } catch (error) {
      logger.error("Failed to fetch merchant by address", error);
      res.status(500).json({ error: "Failed to fetch merchant" });
    }
  }

  static async getAllMerchants(req: Request, res: Response) {
    try {
      const merchants = await MerchantModel.findAll();
      res.json(merchants);
    } catch (error) {
      logger.error("Failed to fetch merchants", error);
      res.status(500).json({ error: "Failed to fetch merchants" });
    }
  }
}
