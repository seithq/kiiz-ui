import { ArrowRight, Plus } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/registry/new-york/ui/button"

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
    </main>
  )
}
