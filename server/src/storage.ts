import { Pool } from 'pg'

export interface IStorage {
  getMachines(): Promise<any[]>
  getMachine(id: string): Promise<any | null>
  createMachine(payload: any): Promise<any>
  // ... other CRUD signatures
}

export class DatabaseStorage implements IStorage {
  private pool: Pool
  constructor(connectionString: string) {
    this.pool = new Pool({ connectionString })
  }

  async getMachines() {
    const { rows } = await this.pool.query('SELECT * FROM machines LIMIT 100')
    return rows
  }

  async getMachine(id: string) {
    const { rows } = await this.pool.query('SELECT * FROM machines WHERE id = $1', [id])
    return rows[0] ?? null
  }

  async createMachine(payload: any) {
    // minimal upsert example - needs proper schema
    const { name } = payload
    const { rows } = await this.pool.query(
      'INSERT INTO machines(name) VALUES($1) RETURNING *',
      [name]
    )
    return rows[0]
  }
}
