import { ArrowRight, Plus } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/registry/new-york/ui/button"
import { DeployProgress } from "@/registry/new-york/ui/deploy-progress"
import { Loader } from "@/registry/new-york/ui/loader"
import { Spinner } from "@/registry/new-york/ui/spinner"

const registryConfig = `"registries": {
  "@kiiz": "https://ui.kiiz.cloud/r/{name}.json"
}`

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 font-mono text-code">
      {children}
    </pre>
  )
}

const swatches = [
  "bg-background",
  "bg-card",
  "bg-secondary",
  "bg-surface-strong",
  "bg-primary",
  "bg-brand",
  "bg-destructive",
  "bg-foreground"
]

const typeStyles = ["text-h1", "text-h2", "text-h3", "text-body-lg", "text-body", "text-small"]

function Item({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-h2">{name}</h2>
      <div className="rounded-lg border border-border bg-card p-6">{children}</div>
      <Code>{`pnpm dlx shadcn@latest add @kiiz/${name}`}</Code>
    </section>
  )
}

export default function App() {
  return (
    <main className="mx-auto max-w-3xl space-y-12 px-4 py-12">
      <header className="space-y-4">
        <h1 className="text-h1">Kiiz UI</h1>
        <p className="text-muted-foreground">
          The Kiiz components, for the shadcn CLI. Add the registry to your components.json, then
          add components by name.
        </p>
        <Code>{registryConfig}</Code>
      </header>

      <Item name="theme">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            {swatches.map((swatch) => (
              <div key={swatch} className="space-y-1">
                <div className={`size-12 rounded-md border border-border ${swatch}`} />
                <p className="font-mono text-label text-muted-foreground">
                  {swatch.replace("bg-", "")}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            {typeStyles.map((style) => (
              <p key={style} className={style}>
                {style}: Деплой завершён
              </p>
            ))}
            <p className="font-mono text-code">text-code: kiiz deploy --app web</p>
          </div>
        </div>
      </Item>

      <Item name="button">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Deploy</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Delete</Button>
          <Button variant="link">Link</Button>
          <Button size="sm">
            Next <ArrowRight />
          </Button>
          <Button size="icon" aria-label="Add">
            <Plus />
          </Button>
        </div>
      </Item>

      <Item name="spinner">
        <div className="flex flex-wrap items-center gap-6">
          <Spinner delayed={false} />
          <Spinner size="md" delayed={false} />
          <Spinner size="lg" delayed={false} />
          <Spinner size="lg" label="Loading" />
          <Button disabled>
            <Spinner delayed={false} /> Деплой
          </Button>
          <Button variant="outline" disabled>
            <Spinner delayed={false} /> Сохранение
          </Button>
        </div>
      </Item>

      <Item name="loader">
        <div className="flex flex-wrap items-center gap-12">
          <Loader delayed={false} />
          <Loader variant="cloud" delayed={false} />
        </div>
      </Item>

      <Item name="deploy-progress">
        <div className="grid gap-6 sm:grid-cols-2">
          <DeployProgress done={2} />
          <DeployProgress done={2} failed />
          <DeployProgress done={5} />
          <DeployProgress steps={3} done={1} />
          <DeployProgress variant="bar" value={40} />
          <DeployProgress variant="bar" />
          <DeployProgress variant="bar" value={70} failed />
          <DeployProgress variant="bar" value={100} />
        </div>
      </Item>
    </main>
  )
}
