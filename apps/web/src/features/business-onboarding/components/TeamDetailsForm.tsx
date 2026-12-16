"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Plus, Trash2, Users } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";
import { Modal } from "@/shared/components/ui/Modal";
import { TextField } from "@/shared/components/forms/TextField";

import type { Employee, TeamDetails } from "../types/team-details";
import styles from "../business-onboarding.module.css";

type TeamSize = {
  value: string;
  label: string;
  description: string;
};

const TEAM_SIZES: readonly TeamSize[] = [
  { value: "1-20", label: "1-20", description: "Pequeño" },
  { value: "21-49", label: "21-49", description: "Mediano" },
  { value: "50-plus", label: "50 +", description: "Grande" },
];

export function TeamDetailsForm({
  onContinue,
}: {
  onContinue: (details: TeamDetails) => void;
}) {
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [teamSize, setTeamSize] = useState("1-20");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isEmployeeDialogOpen, setIsEmployeeDialogOpen] = useState(false);

  const addEmployee = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("employeeName") ?? "").trim();
    const email = String(formData.get("employeeEmail") ?? "").trim();
    const phone = String(formData.get("employeePhone") ?? "").trim();

    setEmployees((current) => [
      ...current,
      { id: crypto.randomUUID(), name, email, phone },
    ]);
    setIsEmployeeDialogOpen(false);
    event.currentTarget.reset();
  };

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onContinue({
      employees,
      ownerEmail,
      ownerName,
      ownerPhone,
      teamSize,
    });
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleContinue}>
        <header>
          <h1 className={styles.formHeading}>Datos del propietario</h1>
          <p className={styles.formIntro}>
            La persona que estará al frente de este espacio.
          </p>
        </header>

        <div className={styles.ownerFields}>
          <label className={styles.field} htmlFor="owner-name">
            <span className={styles.fieldLabel}>Nombre completo</span>
            <TextField
              autoComplete="name"
              className={styles.textInput}
              id="owner-name"
              onChange={(event) => setOwnerName(event.currentTarget.value)}
              placeholder="Nombre y apellidos"
              required
              value={ownerName}
            />
          </label>
          <label className={styles.field} htmlFor="owner-email">
            <span className={styles.fieldLabel}>Correo electrónico</span>
            <TextField
              autoComplete="email"
              className={styles.textInput}
              id="owner-email"
              onChange={(event) => setOwnerEmail(event.currentTarget.value)}
              placeholder="correo@ejemplo.com"
              required
              type="email"
              value={ownerEmail}
            />
          </label>
          <label className={styles.field} htmlFor="owner-phone">
            <span className={styles.fieldLabel}>Teléfono</span>
            <TextField
              autoComplete="tel"
              className={styles.textInput}
              id="owner-phone"
              onChange={(event) => setOwnerPhone(event.currentTarget.value)}
              placeholder="+52 0000 0000"
              required
              type="tel"
              value={ownerPhone}
            />
          </label>
        </div>

        <section
          aria-labelledby="team-size-heading"
          className={styles.section}
        >
          <div>
            <h2 className={styles.sectionHeading} id="team-size-heading">
              El tamaño de tu equipo
            </h2>
            <p className={styles.sectionDescription}>
              ¿Cuántos empleados tiene tu negocio? Selecciona un rango aproximado
            </p>
            <div
              aria-labelledby="team-size-heading"
              className={styles.teamSizes}
              role="radiogroup"
            >
              {TEAM_SIZES.map((size) => (
                <label className={styles.optionCard} key={size.value}>
                  <input
                    checked={teamSize === size.value}
                    name="teamSize"
                    onChange={() => setTeamSize(size.value)}
                    type="radio"
                    value={size.value}
                  />
                  <Users aria-hidden="true" className={styles.optionIcon} />
                  <span className={styles.optionCopy}>
                    <span className={styles.optionTitle}>{size.label}</span>
                    <span className={styles.optionDescription}>
                      {size.description}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="employees-heading" className={styles.section}>
          <div>
            <h2 className={styles.sectionHeading} id="employees-heading">
              Registro de empleados
            </h2>
            <p className={styles.sectionDescription}>
              Puedes agregarlos ahora o hacerlo más adelante. No se enviarán
              invitaciones.
            </p>
          </div>
          <div className={styles.employeePanel}>
            {employees.length === 0 ? (
              <>
                <span aria-hidden="true" className={styles.employeeEmptyIcon}>
                  <Users size={28} strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className={styles.employeeEmptyTitle}>
                    Tu equipo empieza aquí
                  </h3>
                  <p className={styles.employeeEmptyDescription}>
                    Aún no tienes agregado ningún empleado
                  </p>
                </div>
              </>
            ) : (
              <ul aria-label="Empleados agregados" className={styles.employeeList}>
                {employees.map((employee) => (
                  <li className={styles.employeeRow} key={employee.id}>
                    <span className={styles.employeeInfo}>
                      <span className={styles.employeeName}>
                        {employee.name}
                      </span>
                      <span className={styles.employeeEmail}>
                        {employee.email}
                        {employee.phone ? ` · ${employee.phone}` : ""}
                      </span>
                    </span>
                    <button
                      aria-label={`Quitar a ${employee.name}`}
                      className={styles.removeEmployeeButton}
                      onClick={() =>
                        setEmployees((current) =>
                          current.filter((item) => item.id !== employee.id),
                        )
                      }
                      type="button"
                    >
                      <Trash2 aria-hidden="true" size={18} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={styles.employeeActions}>
            <Button
              className={styles.addEmployeeButton}
              onClick={() => setIsEmployeeDialogOpen(true)}
              type="button"
            >
              Agregar empleado
              <Plus aria-hidden="true" size={17} />
            </Button>
          </div>
        </section>

        <div className={styles.formFooter}>
          <Button className={styles.submitButton} type="submit">
            Continuar
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
          </Button>
        </div>
      </form>

      <Modal
        describedBy="employee-dialog-description"
        labelledBy="employee-dialog-title"
        onClose={() => setIsEmployeeDialogOpen(false)}
        open={isEmployeeDialogOpen}
      >
        <div className={styles.modalContent}>
          <h2 className={styles.modalTitle} id="employee-dialog-title">
            Agregar empleado
          </h2>
          <p className={styles.modalDescription} id="employee-dialog-description">
            Agrega sus datos. No se enviarán invitaciones.
          </p>
          <form className={styles.modalForm} onSubmit={addEmployee}>
            <label className={styles.field} htmlFor="employee-name">
              <span className={styles.fieldLabel}>Nombre completo</span>
              <TextField
                autoComplete="name"
                className={styles.textInput}
                id="employee-name"
                name="employeeName"
                placeholder="Nombre y apellidos"
                required
              />
            </label>
            <label className={styles.field} htmlFor="employee-email">
              <span className={styles.fieldLabel}>Correo electrónico</span>
              <TextField
                autoComplete="email"
                className={styles.textInput}
                id="employee-email"
                name="employeeEmail"
                placeholder="correo@ejemplo.com"
                required
                type="email"
              />
            </label>
            <label className={styles.field} htmlFor="employee-phone">
              <span className={styles.fieldLabel}>Teléfono</span>
              <TextField
                autoComplete="tel"
                className={styles.textInput}
                id="employee-phone"
                name="employeePhone"
                placeholder="+52 0000 0000"
                type="tel"
              />
            </label>
            <div className={styles.modalActions}>
              <Button
                onClick={() => setIsEmployeeDialogOpen(false)}
                type="button"
                variant="secondary"
              >
                Cancelar
              </Button>
              <Button type="submit">Agregar</Button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
}
