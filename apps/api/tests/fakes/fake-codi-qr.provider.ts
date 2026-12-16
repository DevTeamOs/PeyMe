import type {
  CodiQr,
  CodiQrProvider,
  CreateCodiQrInput,
} from "../../src/modules/payment/application/ports/outbound/codi-qr-provider.js";

export class FakeCodiQrProvider implements CodiQrProvider {
  readonly calls: CreateCodiQrInput[] = [];
  nextResult: CodiQr = {
    id: "QR-TEST-1",
    qrString: "{\"TYP\":1}",
    qrImage: "base64-png",
  };
  nextError: Error | null = null;

  async createQr(input: CreateCodiQrInput): Promise<CodiQr> {
    this.calls.push(input);
    if (this.nextError) throw this.nextError;
    return this.nextResult;
  }
}
