import { query } from "../config/database";

export interface Merchant {
  id: string;
  stellar_address: string;
  contract_id: string;
  name: string;
  category: "grocery" | "retail" | "digital" | "other";
  created_at: Date;
  is_active: boolean;
}

export class MerchantModel {
  static async create(merchant: Partial<Merchant>): Promise<Merchant> {
    const result = await query<Merchant>(
      `INSERT INTO merchants (stellar_address, contract_id, name, category)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        merchant.stellar_address,
        merchant.contract_id,
        merchant.name,
        merchant.category,
      ]
    );
    return result[0];
  }

  static async findById(id: string): Promise<Merchant | null> {
    const result = await query<Merchant>(
      "SELECT * FROM merchants WHERE id = $1",
      [id]
    );
    return result[0] || null;
  }

  static async findByAddress(address: string): Promise<Merchant | null> {
    const result = await query<Merchant>(
      "SELECT * FROM merchants WHERE stellar_address = $1",
      [address]
    );
    return result[0] || null;
  }

  static async findByContractId(contractId: string): Promise<Merchant | null> {
    const result = await query<Merchant>(
      "SELECT * FROM merchants WHERE contract_id = $1",
      [contractId]
    );
    return result[0] || null;
  }

  static async findAll(): Promise<Merchant[]> {
    return query<Merchant>(
      "SELECT * FROM merchants WHERE is_active = true ORDER BY created_at DESC"
    );
  }
}
