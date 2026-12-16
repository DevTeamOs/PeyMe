"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Pencil, Plus, Trash2, Users } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";
import { TextField } from "@/shared/components/forms/TextField";
import { getEmailError, toPhoneDigits } from "@/shared/utils/contact";

import type { Employee, TeamDetails } from "../types/team-details";
import {
  getEmployeeErrors,
  type EmployeeDraft,
  type EmployeeErrors,
} from "../utils/employee-validation";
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

const EMPTY_EMPLOYEE_DRAFT: EmployeeDraft = {
  email: "",
  name: "",
  phone: "",
};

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
  const [isEmployeeEditorOpen, setIsEmployeeEditorOpen] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState<string | null>(
    null,
  );
  const [employeeDraft, setEmployeeDraft] =
    useState<EmployeeDraft>(EMPTY_EMPLOYEE_DRAFT);
  const [employeeErrors, setEmployeeErrors] = useState<EmployeeErrors>({});

  const openNewEmployeeEditor = () => {
    setEmployeeDraft(EMPTY_EMPLOYEE_DRAFT);
    setEditingEmployeeId(null);
    setIsEmployeeEditorOpen(true);
  };

  const openEditEmployeeEditor = (employee: Employee) => {
    setEmployeeDraft({
      email: employee.email,
      name: employee.name,
      phone: employee.phone,
    });
    setEditingEmployeeId(employee.id);
    setIsEmployeeEditorOpen(true);
  };

  const closeEmployeeEditor = () => {
    setIsEmployeeEditorOpen(false);
    setEmployeeErrors({});
    setEditingEmployeeId(null);
    setEmployeeDraft(EMPTY_EMPLOYEE_DRAFT);
  };

  const saveEmployee = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const employee = {
      email: employeeDraft.email.trim(),
      name: employeeDraft.name.trim(),
      phone: employeeDraft.phone,
    };
    const errors = getEmployeeErrors(
      employee,
      employees
        .filter((item) => item.id !== editingEmployeeId)
        .map((item) => item.email),
    );
    const firstInvalid = (["name", "email", "phone"] as const).find(
      (field) => errors[field],
    );

    setEmployeeErrors(errors);

    if (firstInvalid) {
      document.getElementById(`employee-${firstInvalid}`)?.focus();
      return;
    }

    if (editingEmployeeId) {
      setEmployees((current) =>
        current.map((item) =>
          item.id === editingEmployeeId ? { ...item, ...employee } : item,
        ),
      );
    } else {
      setEmployees((current) => [
        ...current,
        { id: crypto.randomUUID(), ...employee },
      ]);
    }

    closeEmployeeEditor();
  };

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onContinue({
      employees,
      ownerEmail: ownerEmail.trim(),
      ownerName: ownerName.trim(),
      ownerPhone,
      teamSize,
    });
  };

  return (
    <div className={styles.form}>
      <form
        className={styles.teamDetailsForm}
        id="team-details-form"
        onSubmit={handleContinue}
      >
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
              onChange={(event) => {
                const email = event.currentTarget.value;

                event.currentTarget.setCustomValidity(getEmailError(email));
                setOwnerEmail(email);
              }}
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
              inputMode="numeric"
              onChange={(event) =>
                setOwnerPhone(toPhoneDigits(event.currentTarget.value))
              }
              pattern="[0-9]{10}"
              placeholder="5512345678"
              required
              title="Escribe los 10 dígitos del teléfono."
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
      </form>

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
                  <span className={styles.employeeRowActions}>
                    <button
                      aria-label={`Editar a ${employee.name}`}
                      className={styles.employeeActionButton}
                      disabled={isEmployeeEditorOpen}
                      onClick={() => openEditEmployeeEditor(employee)}
                      type="button"
                    >
                      <Pencil aria-hidden="true" size={22} />
                    </button>
                    <button
                      aria-label={`Quitar a ${employee.name}`}
                      className={styles.employeeActionButton}
                      disabled={isEmployeeEditorOpen}
                      onClick={() =>
                        setEmployees((current) =>
                          current.filter((item) => item.id !== employee.id),
                        )
                      }
                      type="button"
                    >
                      <Trash2 aria-hidden="true" size={22} />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {isEmployeeEditorOpen ? (
          <form
            className={styles.employeeEditor}
            noValidate
            onSubmit={saveEmployee}
          >
            <h3 className={styles.employeeEditorTitle}>
              {editingEmployeeId ? "Editar empleado" : "Nuevo empleado"}
            </h3>
            <div className={styles.employeeEditorFields}>
              <div className={styles.field}>
                <label
                  className={styles.fieldLabel}
                  htmlFor="employee-name"
                >
                  Nombre completo
                </label>
                <TextField
                  aria-describedby={
                    employeeErrors.name ? "employee-name-error" : undefined
                  }
                  aria-invalid={Boolean(employeeErrors.name)}
                  autoComplete="name"
                  className={styles.textInput}
                  id="employee-name"
                  onChange={(event) => {
                    const name = event.currentTarget.value;

                    setEmployeeDraft((current) => ({
                      ...current,
                      name,
                    }));
                  }}
                  placeholder="Nombre y apellidos"
                  required
                  value={employeeDraft.name}
                />
                {employeeErrors.name ? (
                  <p
                    className={styles.employeeError}
                    id="employee-name-error"
                    role="alert"
                  >
                    {employeeErrors.name}
                  </p>
                ) : null}
              </div>
              <div className={styles.field}>
                <label
                  className={styles.fieldLabel}
                  htmlFor="employee-email"
                >
                  Correo electrónico
                </label>
                <TextField
                  aria-describedby={
                    employeeErrors.email ? "employee-email-error" : undefined
                  }
                  aria-invalid={Boolean(employeeErrors.email)}
                  autoComplete="email"
                  className={styles.textInput}
                  id="employee-email"
                  onChange={(event) => {
                    const email = event.currentTarget.value;

                    setEmployeeDraft((current) => ({
                      ...current,
                      email,
                    }));
                  }}
                  placeholder="correo@ejemplo.com"
                  required
                  type="email"
                  value={employeeDraft.email}
                />
                {employeeErrors.email ? (
                  <p
                    className={styles.employeeError}
                    id="employee-email-error"
                    role="alert"
                  >
                    {employeeErrors.email}
                  </p>
                ) : null}
              </div>
              <div className={styles.field}>
                <label
                  className={styles.fieldLabel}
                  htmlFor="employee-phone"
                >
                  Teléfono (opcional)
                </label>
                <TextField
                  aria-describedby={
                    employeeErrors.phone ? "employee-phone-error" : undefined
                  }
                  aria-invalid={Boolean(employeeErrors.phone)}
                  autoComplete="tel"
                  className={styles.textInput}
                  id="employee-phone"
                  inputMode="numeric"
                  onChange={(event) => {
                    const phone = toPhoneDigits(event.currentTarget.value);

                    setEmployeeDraft((current) => ({
                      ...current,
                      phone,
                    }));
                  }}
                  placeholder="5512345678"
                  type="tel"
                  value={employeeDraft.phone}
                />
                {employeeErrors.phone ? (
                  <p
                    className={styles.employeeError}
                    id="employee-phone-error"
                    role="alert"
                  >
                    {employeeErrors.phone}
                  </p>
                ) : null}
              </div>
            </div>
            <div className={styles.employeeEditorActions}>
              <Button
                onClick={closeEmployeeEditor}
                type="button"
                variant="secondary"
              >
                Cancelar
              </Button>
              <Button type="submit">Guardar</Button>
            </div>
          </form>
        ) : (
          <div className={styles.employeeActions}>
            <Button
              className={styles.addEmployeeButton}
              onClick={openNewEmployeeEditor}
              type="button"
            >
              Agregar empleado
              <Plus aria-hidden="true" size={17} />
            </Button>
          </div>
        )}

        <div className={styles.formFooter}>
          <Button
            className={styles.submitButton}
            disabled={isEmployeeEditorOpen}
            form="team-details-form"
            type="submit"
          >
            Continuar
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
          </Button>
        </div>
      </section>
    </div>
  );
}
