"use client";

import { CircleAlert, CircleCheck, Clock } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

import { Button } from "@/shared/components/ui/Button";
import { Modal } from "@/shared/components/ui/Modal";
import type { Sale } from "@/shared/types/sale";
import { formatCurrency } from "@/shared/utils/currency";
import { formatSaleFolio, getSaleTotal } from "@/shared/utils/sales";

import styles from "../points-of-sale.module.css";
import { QrCountdown } from "./QrCountdown";

/** Lado del QR dentro del marco de la referencia. */
const QR_SIZE = 262;

/** Mensaje final de una venta que ya no espera pago. */
const RESULTS = {
  accepted: {
    description: "El pago con CoDi se recibió correctamente.",
    icon: CircleCheck,
    title: "¡Pago recibido!",
  },
  error: {
    description: "No se pudo completar el cobro. Crea una venta nueva.",
    icon: CircleAlert,
    title: "Error en el cobro",
  },
  expired: {
    description: "Nadie pagó a tiempo. Crea una venta nueva para cobrar.",
    icon: Clock,
    title: "El QR expiró",
  },
} as const;

type SaleQrDialogProps = {
  /** Venta cuyo QR se muestra; `null` mantiene el diálogo cerrado. */
  sale: Sale | null;
  onClose: () => void;
};

/** Modal de cobro: muestra el QR CoDi y cambia solo al recibir el pago. */
export function SaleQrDialog({ onClose, sale }: SaleQrDialogProps) {
  const result = sale && sale.status !== "pending" ? RESULTS[sale.status] : null;
  const ResultIcon = result?.icon;

  return (
    <Modal
      describedBy="sale-qr-description"
      labelledBy="sale-qr-title"
      onClose={onClose}
      open={sale !== null}
    >
      {sale ? (
        <>
          {ResultIcon ? (
            <ResultIcon
              aria-hidden="true"
              className={styles.qrResultIcon}
              data-status={sale.status}
              size={88}
              strokeWidth={1.5}
            />
          ) : null}

          <div aria-live="polite">
            <h2 className={styles.qrTitle} id="sale-qr-title">
              {result?.title ?? "Escanea el QR"}
            </h2>
            <p className={styles.qrSubtitle} id="sale-qr-description">
              {result?.description ??
                "Escanea este QR desde la app de tu banco para pagar con CoDi"}
            </p>
          </div>

          <p className={styles.qrAmount}>{formatCurrency(getSaleTotal(sale))}</p>
          <p className={styles.qrConcept}>{sale.items[0]?.name}</p>

          {result ? null : sale.codiCode ? (
            <>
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
              <p className={styles.qrWaiting}>Esperando el pago…</p>
              {sale.expiresAt ? <QrCountdown expiresAt={sale.expiresAt} /> : null}
            </>
          ) : (
            <p className={styles.qrWaiting}>Esta venta no tiene un QR disponible.</p>
          )}

          <Button className={styles.qrCloseButton} onClick={onClose} size="sm">
            Cerrar
          </Button>
        </>
      ) : null}
    </Modal>
  );
}
