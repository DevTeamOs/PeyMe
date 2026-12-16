import { ONBOARDING_STEPS } from "../constants/onboarding-steps";
import styles from "../business-onboarding.module.css";

type OnboardingStepperProps = {
  /** Paso en el que está el usuario. */
  currentStepId: string;
  onStepSelect?: (stepId: string) => void;
};

/**
 * Progreso del alta: cada paso con su punto y su etiqueta. El paso actual va
 * con anillo, los completados sólidos y los pendientes atenuados.
 * En pantallas angostas el mismo seguimiento se acomoda en horizontal.
 */
export function OnboardingStepper({
  currentStepId,
  onStepSelect,
}: OnboardingStepperProps) {
  const currentIndex = ONBOARDING_STEPS.findIndex(
    (step) => step.id === currentStepId,
  );

  return (
    <nav aria-label="Pasos para crear tu negocio" className={styles.stepper}>
      <ol className={styles.stepList}>
        {ONBOARDING_STEPS.map((step, index) => {
          const status =
            index === currentIndex
              ? "current"
              : index < currentIndex
                ? "done"
                : "pending";

          return (
            <li
              aria-current={status === "current" ? "step" : undefined}
              className={styles.step}
              data-status={status}
              key={step.id}
            >
              <button
                className={styles.stepControl}
                disabled={status !== "done"}
                onClick={() => onStepSelect?.(step.id)}
                type="button"
              >
                <span aria-hidden="true" className={styles.stepDot}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.stepLabel} title={step.label}>
                  {step.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
