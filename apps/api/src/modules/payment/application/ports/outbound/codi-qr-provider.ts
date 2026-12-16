/**
 * Puerto de salida hacia el proveedor de QR CoDi (Pey).
 * La aplicación no conoce URLs, API keys ni el formato HTTP de Pey.
 */

export interface CreateCodiQrInput {
  amount: number;
  concept: string;
  expiration: number;
  numRef: string;
  generateImage: boolean;
  bankAccountId?: string;
  metadata?: Record<string, string>;
}

export interface CodiQr {
  id: string;
  qrString: string;
  qrImage: string | null;
}

export interface CodiQrProvider {
  createQr(input: CreateCodiQrInput): Promise<CodiQr>;
}
