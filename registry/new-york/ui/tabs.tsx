import * as React from "react"

import { cn } from "@/lib/utils"

type TabsContextValue = {
  baseId: string
  value: string
  onValueChange: (value: string) => void
  activationMode: "automatic" | "manual"
}

const TabsContext = React.createContext<TabsContextValue | null>(null)

function useTabsContext() {
  const ctx = React.useContext(TabsContext)
  if (!ctx) {
    throw new Error("TabsTrigger and TabsContent must be used inside Tabs")
  }
  return ctx
}

/**
 * Accessible horizontal tabbed interface following WAI-ARIA and Modern Web
 * Guidance: single-row capsule track (never wraps, scrolls horizontally on
 * narrow screens), elevated active pill with specular rim and turquoise icon /
 * count accents, keyboard arrow/Home/End navigation, Forced Colors support,
 * and an unstyled outer tabpanel container.
 */
function Tabs({
  value: controlledValue,
  defaultValue,
  onValueChange,
  activationMode = "automatic",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** "automatic" selects on arrow focus; "manual" requires Enter/Space. */
  activationMode?: "automatic" | "manual"
}) {
  const baseId = React.useId()
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "")
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : uncontrolled

  const handleValueChange = React.useCallback(
    (next: string) => {
      if (!isControlled) setUncontrolled(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange]
  )

  return (
    <TabsContext.Provider
      value={{ baseId, value, onValueChange: handleValueChange, activationMode }}
    >
      <div data-slot="tabs" className={cn("flex flex-col", className)} {...props} />
    </TabsContext.Provider>
  )
}

function TabsList({
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<"div"> & {
  /** Accessible name for the tablist (required when no aria-labelledby is set). */
  "aria-label"?: string
}) {
  const { activationMode, onValueChange } = useTabsContext()

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return

    const list = event.currentTarget
    const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'))
    if (tabs.length === 0) return

    const currentIndex = tabs.indexOf(document.activeElement as HTMLButtonElement)
    if (currentIndex < 0) return

    let nextIndex: number | null = null
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % tabs.length
        break
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
        break
      case "Home":
        nextIndex = 0
        break
      case "End":
        nextIndex = tabs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    const nextTab = tabs[nextIndex]
    nextTab.focus()
    nextTab.scrollIntoView({ block: "nearest", inline: "nearest" })
    if (activationMode === "automatic") {
      const nextValue = nextTab.dataset.value
      if (nextValue !== undefined) onValueChange(nextValue)
    }
  }

  return (
    <div
      data-slot="tabs-list"
      role="tablist"
      aria-orientation="horizontal"
      onKeyDown={handleKeyDown}
      className={cn(
        "inline-flex w-fit max-w-full [scroll-snap-type:inline_proximity] flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-border bg-secondary p-1",
        className
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  value,
  count,
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  value: string
  /** Optional count badge displayed next to the tab label (e.g. number of deploys or env vars). */
  count?: React.ReactNode
}) {
  const { baseId, value: activeValue, onValueChange } = useTabsContext()
  const selected = activeValue === value
  const tabId = `${baseId}-tab-${value}`

  return (
    <button
      id={tabId}
      type="button"
      role="tab"
      data-slot="tabs-trigger"
      data-value={value}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          onValueChange(value)
          event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })
        }
      }}
      className={cn(
        "group relative inline-flex flex-none cursor-pointer [scroll-snap-align:start] items-center gap-1.5 rounded-full border border-transparent px-3.5 py-1.5 text-small font-medium whitespace-nowrap text-muted-foreground transition-[background-color,color,border-color,box-shadow] duration-150 ease-out outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-secondary disabled:pointer-events-none disabled:opacity-50 aria-selected:border-border aria-selected:bg-background aria-selected:text-foreground aria-selected:shadow-sm motion-reduce:transition-none dark:aria-selected:border-white/12 dark:aria-selected:bg-[#1f282d] dark:aria-selected:shadow-[0_2px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] forced-colors:aria-selected:border-[Highlight] [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:transition-colors aria-selected:[&_svg]:text-turquoise",
        className
      )}
      {...props}
    >
      {children}
      {count !== undefined && (
        <span className="rounded-full bg-surface-strong px-1.5 py-px font-mono text-[11px] leading-4 text-muted-foreground kz-tabular transition-colors group-aria-selected:bg-turquoise-soft group-aria-selected:text-turquoise">
          {count}
        </span>
      )}
    </button>
  )
}

function TabsContent({
  value,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  value: string
}) {
  const { baseId, value: activeValue } = useTabsContext()
  const selected = activeValue === value
  const tabId = `${baseId}-tab-${value}`

  return (
    <div
      role="tabpanel"
      data-slot="tabs-content"
      aria-labelledby={tabId}
      hidden={!selected}
      tabIndex={selected ? 0 : undefined}
      {...props}
    >
      <div className={cn("pt-6", className)}>{children}</div>
    </div>
  )
}

export { Tabs, TabsContent, TabsList, TabsTrigger }
