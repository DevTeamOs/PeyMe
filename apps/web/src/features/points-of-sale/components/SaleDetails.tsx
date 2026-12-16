"use client";

import { useState, type FormEvent } from "react";
import { Barcode, PackageOpen, ShoppingBag, X } from "lucide-react";

import type { Sale } from "@/shared/types/sale";
import { TextField } from "@/shared/components/forms/TextField";
import { Button } from "@/shared/components/ui/Button";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";
import { formatSaleFolio, getItemTotal, getSaleTotal } from "@/shared/utils/sales";

import styles from "../points-of-sale.module.css";

type SaleDetailsProps = {
  /** Venta a detallar; `null` es la captura de una venta nueva. */
  sale: Sale | null;
  onClose: () => void;
  /** Muestra el QR de cobro; solo en ventas pendientes. */
  onGenerateQr?: (saleId: string) => void;
};

/**
 * Panel de detalle de la venta. La cabecera y el pie quedan fijos y solo la
 * lista de artículos crece o se desplaza, así que una venta con muchos
 * productos no mueve el total ni el botón del QR.
 */
export function SaleDetails({ onClose, onGenerateQr, sale }: SaleDetailsProps) {
  const createdAt = sale ? formatDateAndTime(sale.createdAt) : null;
  const [productCode, setProductCode] = useState("");
  const [productCodeStatus, setProductCodeStatus] = useState("");

  const handleAddProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!productCode.trim()) {
      setProductCodeStatus("Ingresa un código antes de agregar un artículo.");
      return;
    }
    setProductCodeStatus(
      "El catálogo de productos todavía no está conectado.",
    );
  };

  return (
    <aside aria-labelledby="sale-details-title" className={styles.details}>
      <div className={styles.detailsHeader}>
        <div className={styles.detailsRow}>
          <h2 className={styles.detailsTitle} id="sale-details-title">
            {sale ? "Detalles de la compra" : "Nueva Venta"}
          </h2>
          <button
            aria-label="Cerrar detalles"
            className={styles.detailsClose}
            onClick={onClose}
            title="Cerrar detalles"
            type="button"
          >
            <X aria-hidden="true" size={20} strokeWidth={2} />
          </button>
        </div>

        {sale && createdAt ? (
          <div className={styles.detailsRow}>
            <span className={styles.date}>{createdAt.date}</span>
            <span className={styles.time}>{createdAt.time}</span>
          </div>
        ) : null}
      </div>

      <span aria-hidden="true" className={styles.divider} />

      {sale ? (
        <ul
          aria-label={`Artículos de la venta ${formatSaleFolio(sale.id)}`}
          className={styles.detailsItems}
        >
          {sale.items.map((item) => (
            <li className={styles.detailsItem} key={item.id}>
              {/* PENDIENTE: aquí va la imagen del producto. Por ahora, la bolsa. */}
              <span aria-hidden="true" className={styles.itemIcon}>
                <ShoppingBag size={22} strokeWidth={1.75} />
              </span>
              <span aria-hidden="true" className={styles.itemSeparator} />
              <span className={styles.itemInfo}>
                <span className={styles.itemTitle}>{item.name}</span>
                <span className={styles.itemMeta}>
                  Cantidad: {item.quantity}
                </span>
                <span className={styles.itemPrice}>
                  {formatCurrency(getItemTotal(item))}
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <form
            className={styles.newSaleForm}
            onSubmit={handleAddProduct}
          >
            <label className={styles.productCodeLabel} htmlFor="new-sale-product-code">
              Código del productor
            </label>
            <div className={styles.productCodeRow}>
              <div className={styles.productCodeField}>
                <TextField
                  aria-describedby={[
                    "new-sale-product-code-helper",
                    productCodeStatus ? "new-sale-product-code-status" : "",
                  ].filter(Boolean).join(" ")}
                  aria-invalid={
                    productCodeStatus ===
                    "Ingresa un código antes de agregar un artículo."
                  }
                  id="new-sale-product-code"
                  onChange={(event) => {
                    setProductCode(event.target.value);
                    setProductCodeStatus("");
                  }}
                  placeholder="Escribe o escanea el código"
                  value={productCode}
                />
                <Barcode
                  aria-hidden="true"
                  className={styles.barcodeIcon}
                  size={22}
                  strokeWidth={1.75}
                />
              </div>
              <Button
                className={styles.addProductButton}
                size="sm"
                type="submit"
                variant="primary"
              >
                <span className={styles.addProductLabel}>Agregar +</span>
              </Button>
            </div>
            <p
              className={styles.productCodeHelper}
              id="new-sale-product-code-helper"
            >
              Códigos de muestra: ITEM001, ITEM002, ITEM003
            </p>
            {productCodeStatus ? (
              <p
                className={styles.productCodeStatus}
                id="new-sale-product-code-status"
                role="status"
              >
                {productCodeStatus}
              </p>
            ) : null}
          </form>
          <span aria-hidden="true" className={styles.divider} />
          <div className={styles.detailsEmpty}>
            <PackageOpen
              aria-hidden="true"
              className={styles.detailsEmptyIcon}
              size={64}
              strokeWidth={1.5}
            />
            <p className={styles.detailsEmptyText}>
              Todavía no hay artículos. Ingresa un código para comenzar a capturar la venta.
            </p>
          </div>
        </>
      )}

      <span aria-hidden="true" className={styles.divider} />

      <div className={styles.detailsFooter}>
        <div className={styles.detailsTotal}>
          <span>Total</span>
          <span>{formatCurrency(sale ? getSaleTotal(sale) : 0)}</span>
        </div>
        {sale ? (
          sale.status === "pending" ? (
            <Button
              className={styles.qrButton}
              onClick={() => onGenerateQr?.(sale.id)}
              size="sm"
              variant="primary"
            >
              Mostrar QR
            </Button>
          ) : null
        ) : (
          <Button
            className={styles.qrButton}
            disabled
            size="sm"
            variant="primary"
          >
            Generar QR
          </Button>
        )}
      </div>
    </aside>
  );
}
