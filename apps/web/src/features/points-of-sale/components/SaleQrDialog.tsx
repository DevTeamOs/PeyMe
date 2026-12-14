"use client";

import { QRCodeSVG } from "qrcode.react";

import { Button } from "@/shared/components/ui/Button";
import { Modal } from "@/shared/components/ui/Modal";
import type { Sale } from "@/shared/types/sale";
import { formatSaleFolio } from "@/shared/utils/sales";

import styles from "../points-of-sale.module.css";

/** Lado del QR dentro del marco de la referencia. */
const QR_SIZE = 262;

type SaleQrDialogProps = {
  /** Venta cuyo QR se muestra; `null` mantiene el diálogo cerrado. */
  sale: Sale | null;
  onClose: () => void;
};

/** Modal de cobro: QR CODI de la venta y código para capturarlo a mano. */
export function SaleQrDialog({ onClose, sale }: SaleQrDialogProps) {
  return (
    <Modal
      describedBy="sale-qr-description"
      labelledBy="sale-qr-title"
      onClose={onClose}
      open={sale !== null}
    >
      {sale ? (
        <>
          <h2 className={styles.qrTitle} id="sale-qr-title">
            Escanea el QR
          </h2>
          <p className={styles.qrSubtitle} id="sale-qr-description">
            Escanea este QR para proceder con el pago de tu compra con CODI
          </p>

          <div className={styles.qrFrame}>
            <QRCodeSVG
              bgColor="transparent"
              fgColor="currentColor"
              level="M"
              size={QR_SIZE}
              title={`Código QR de la venta ${formatSaleFolio(sale.id)}`}
              value={sale.codiCode}
            />
          </div>

          <p className={styles.qrDivider}>
            <span>O ingresa el código manualmente</span>
          </p>

          <p className={styles.qrCode}>{sale.codiCode}</p>

          <Button className={styles.qrCloseButton} onClick={onClose} size="sm">
            Cerrar
          </Button>
        </>
      ) : null}
    </Modal>
  );
}
