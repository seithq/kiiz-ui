import * as React from "react"

import { cn } from "@/lib/utils"

type SvgProps = Omit<React.ComponentProps<"svg">, "children">

type StepsProps = SvgProps & {
  variant?: "steps"
  /** How many steps the process has (build, push, migrate, release, health). */
  steps?: number
  /** How many steps are done: the index of the step under way. */
  done: number
  /** The step under way failed. */
  failed?: boolean
  /** The accessible name while a step is under way, in the interface's language. */
  label?: (current: number, total: number) => string
  /** The accessible name once the step under way has failed. */
  failedLabel?: (current: number, total: number) => string
  /** The accessible name once every step is done. */
  doneLabel?: string
}

type BarProps = SvgProps & {
  variant: "bar"
  /** 0 to 100; leave it out while the percentage isn't known. Never lower it. */
  value?: number
  failed?: boolean
  /** The accessible name, in the interface's language. */
  label?: string
  /** The accessible name once it has failed. */
  failedLabel?: string
}

/*
 * The bar's value, 0–100, registered as a number so it can ease and
 * animate: the CSS `@property --v`, which the shadcn CLI can't install into a
 * stylesheet without writing it again on every add. Registering it twice
 * throws, as on a hot reload: then it's there already.
 */
if (typeof CSS !== "undefined" && "registerProperty" in CSS) {
  try {
    CSS.registerProperty({ name: "--v", syntax: "<number>", inherits: true, initialValue: "0" })
  } catch {
    // Already registered.
  }
}

/** Each step's curl is 28 units after the one before it. */
const PITCH = 28

/**
 * The README's five steps (132 units) are 9rem wide: each unit is
 * 9/132 rem at any step count, so the curls keep their size.
 */
const REM_PER_UNIT = 9 / 132

/**
 * Progress of anything longer than 10 seconds or made of steps: a deploy,
 * a migration, a backup. `steps` gives each step a curl and turns the
 * current one; `bar` shows the overall progress, for rows in a list, cards
 * and toasts. Put the current step's name and the time so far next to it.
 */
function DeployProgress(props: StepsProps | BarProps) {
  return props.variant === "bar" ? (
    <DeployProgressBar {...props} />
  ) : (
    <DeployProgressSteps {...props} />
  )
}

function DeployProgressSteps({
  className,
  style,
  variant: _variant,
  steps = 5,
  done,
  failed = false,
  label = (current, total) => `Деплой: шаг ${current} из ${total}`,
  failedLabel = (current, total) => `Деплой: шаг ${current} из ${total} не удался`,
  doneLabel = "Деплой: готово",
  ...props
}: StepsProps) {
  const finished = Math.min(Math.max(done, 0), steps)
  const units = PITCH * steps - 8

  return (
    <svg
      data-slot="deploy-progress"
      className={cn(
        "h-auto w-(--kz-steps-width) fill-none stroke-current stroke-3 text-turquoise",
        className
      )}
      style={{ "--kz-steps-width": `${units * REM_PER_UNIT}rem`, ...style } as React.CSSProperties}
      viewBox={`0 0 ${units} 20`}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={steps}
      aria-valuenow={finished}
      aria-label={
        finished === steps
          ? doneLabel
          : failed
            ? failedLabel(finished + 1, steps)
            : label(finished + 1, steps)
      }
      {...props}
    >
      {Array.from({ length: steps }, (_, step) => {
        const x = PITCH * step
        const state =
          step < finished
            ? "stroke-turquoise"
            : step === finished
              ? failed
                ? "stroke-destructive"
                : "origin-center animate-kz-spin stroke-turquoise transform-fill motion-reduce:animate-none"
              : "stroke-surface-strong"

        return (
          <g key={step}>
            {step < steps - 1 && (
              <path
                className={cn(
                  "stroke-2",
                  step < finished ? "stroke-turquoise" : "stroke-surface-strong"
                )}
                d={`M${x + 20} 10 H${x + 28}`}
              />
            )}
            <path
              className={state}
              d={`M${x + 3.6} 10 A6 6 0 0 1 ${x + 15.6} 10 A3.32308 3.32308 0 0 1 ${x + 8.954} 10`}
            />
          </g>
        )
      })}
    </svg>
  )
}

function DeployProgressBar({
  className,
  style,
  variant: _variant,
  value,
  failed = false,
  label = "Деплой",
  failedLabel = "Деплой не удался",
  ...props
}: BarProps) {
  const determinate = value !== undefined
  const percent = determinate ? Math.min(Math.max(value, 0), 100) : undefined

  return (
    <svg
      data-slot="deploy-progress"
      className={cn(
        "h-5.5 w-40 overflow-visible fill-none stroke-current stroke-3 [transition:--v_0.4s_var(--kz-ease)] motion-reduce:transition-none",
        failed ? "text-destructive" : "text-turquoise",
        !determinate &&
          !failed &&
          "animate-kz-bar-v motion-reduce:animate-none motion-reduce:[--v:50]",
        className
      )}
      style={determinate ? ({ "--v": percent, ...style } as React.CSSProperties) : style}
      viewBox="0 0 160 22"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-label={failed ? failedLabel : label}
      {...props}
    >
      <path className="stroke-surface-strong" d="M2 20 H158" />
      <path className="kz-bar-fill" pathLength={100} d="M2 20 H158" />
      {/* Placing the roll needs CSS sqrt(): without it, the line alone. */}
      <path
        className="hidden kz-bar-roll supports-[scale:sqrt(4)]:inline"
        pathLength={100}
        d={ROLL}
      />
    </svg>
  )
}

/**
 * The felt roll at the bar's end: a spiral of constant pitch, drawn from
 * its centre out, whose outer end CSS keeps on the end of the line.
 */
const ROLL =
  "M0.00 0.00 L0.07 0.01 L0.14 0.03 L0.20 0.06 L0.26 0.11 L0.30 0.17 L0.34 0.25 L0.36 0.33 L0.37 0.42 L0.37 0.51 L0.35 0.61 L0.31 0.70 L0.26 0.80 L0.19 0.89 L0.10 0.97 L0.00 1.05 L-0.12 1.11 L-0.25 1.16 L-0.39 1.20 L-0.54 1.22 L-0.70 1.21 L-0.86 1.19 L-1.03 1.14 L-1.20 1.08 L-1.36 0.99 L-1.52 0.87 L-1.66 0.74 L-1.80 0.58 L-1.92 0.41 L-2.02 0.21 L-2.10 0.00 L-2.16 -0.23 L-2.19 -0.47 L-2.20 -0.71 L-2.17 -0.97 L-2.12 -1.23 L-2.04 -1.48 L-1.92 -1.73 L-1.78 -1.98 L-1.60 -2.21 L-1.40 -2.42 L-1.17 -2.62 L-0.91 -2.80 L-0.63 -2.94 L-0.32 -3.06 L-0.00 -3.15 L0.34 -3.20 L0.68 -3.22 L1.04 -3.20 L1.40 -3.13 L1.75 -3.03 L2.10 -2.89 L2.44 -2.71 L2.76 -2.48 L3.06 -2.22 L3.33 -1.93 L3.58 -1.59 L3.79 -1.23 L3.97 -0.84 L4.11 -0.43 L4.20 -0.00 L4.25 0.45 L4.25 0.90 L4.19 1.36 L4.09 1.82 L3.94 2.27 L3.74 2.72 L3.49 3.14 L3.19 3.54 L2.84 3.91 L2.45 4.24 L2.02 4.54 L1.56 4.79 L1.06 5.00 L0.54 5.15 L0.00 5.25 L-0.56 5.29 L-1.12 5.27 L-1.69 5.19 L-2.25 5.05 L-2.80 4.85 L-3.33 4.59 L-3.84 4.27 L-4.32 3.89 L-4.76 3.46 L-5.15 2.97 L-5.50 2.45 L-5.79 1.88 L-6.03 1.28 L-6.20 0.65 L-6.30 0.00 L-6.34 -0.67 L-6.30 -1.34 L-6.19 -2.01 L-6.01 -2.68 L-5.76 -3.32 L-5.44 -3.95 L-5.05 -4.54 L-4.59 -5.10 L-4.07 -5.61 L-3.50 -6.06 L-2.88 -6.46 L-2.21 -6.79 L-1.50 -7.05 L-0.76 -7.24 L-0.00 -7.35 L0.78 -7.38 L1.56 -7.33 L2.34 -7.19 L3.10 -6.97 L3.85 -6.67 L4.57 -6.29 L5.25 -5.83 L5.88 -5.29 L6.46 -4.69 L6.97 -4.02 L7.42 -3.30 L7.79 -2.53 L8.08 -1.72 L8.28 -0.87 L8.40 -0.00"

export { DeployProgress }
