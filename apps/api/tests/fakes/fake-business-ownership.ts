import type { BusinessOwnership } from "../../src/modules/payment/application/ports/outbound/business-ownership.js";

export class FakeBusinessOwnership implements BusinessOwnership {
  constructor(private readonly owned: Map<string, string>) {}

  async findByIdAndUserId(id: string, usuarioId: string) {
    return this.owned.get(id) === usuarioId ? { id } : null;
  }
}
