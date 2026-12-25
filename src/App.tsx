import {
  ArrowRight,
  Globe,
  KeyRound,
  LayoutGrid,
  Monitor,
  Moon,
  Plus,
  Rocket,
  Settings,
  Sun
} from "lucide-react"
import type { ReactNode } from "react"
import { useState } from "react"

import { BrandLogo, BrandMark } from "@/registry/new-york/ui/brand-logo"
import { Button } from "@/registry/new-york/ui/button"
import { DeployProgress } from "@/registry/new-york/ui/deploy-progress"
import { Loader } from "@/registry/new-york/ui/loader"
import { Spinner } from "@/registry/new-york/ui/spinner"
import { StatusBadge } from "@/registry/new-york/ui/status-badge"
import {
  SurfaceCard,
  SurfaceCardContent,
  SurfaceCardDescription,
  SurfaceCardFooter,
  SurfaceCardHeader,
  SurfaceCardTitle
} from "@/registry/new-york/ui/surface-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/new-york/ui/tabs"

import { applyThemeChoice, type ThemeChoice } from "./main"

const registryConfig = `"registries": {
  "@kiiz": "https://ui.kiiz.cloud/r/{name}.json"
}`

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-border bg-secondary px-4 py-3 font-mono text-code text-foreground">
      <code>{children}</code>
    </pre>
  )
}

const swatches = [
  { cls: "bg-background", label: "background" },
  { cls: "bg-card", label: "card" },
  { cls: "bg-secondary", label: "secondary" },
  { cls: "bg-primary", label: "primary" },
  { cls: "bg-turquoise", label: "turquoise" },
  { cls: "bg-turquoise-soft", label: "turquoise-soft" },
  { cls: "bg-brand", label: "brand" },
  { cls: "bg-status-ready", label: "status-ready" },
  { cls: "bg-destructive", label: "destructive" }
]

const typeStyles = ["text-h1", "text-h2", "text-h3", "text-body-lg", "text-body", "text-small"]

function Item({ name, summary, children }: { name: string; summary: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-h2">{name}</h2>
        <p className="text-body text-muted-foreground">{summary}</p>
      </div>
      <SurfaceCard>
        <SurfaceCardContent className="pt-6">{children}</SurfaceCardContent>
      </SurfaceCard>
      <Code>{`pnpm dlx shadcn@latest add @kiiz/${name}`}</Code>
    </section>
  )
}

export default function App({ initialTheme }: { initialTheme: ThemeChoice }) {
  const [theme, setTheme] = useState<ThemeChoice>(initialTheme)

  const selectTheme = (next: ThemeChoice) => {
    setTheme(next)
    applyThemeChoice(next)
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border kz-hero-sheen dark:bg-none">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" />
              <span className="font-mono text-label text-muted-foreground">ui.kiiz.cloud</span>
            </div>
            <div
              role="group"
              aria-label="Тема оформления"
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card/85 p-1 backdrop-blur-sm"
            >
              {(
                [
                  { id: "light", label: "Светлая", Icon: Sun },
                  { id: "dark", label: "Обсидиан", Icon: Moon },
                  { id: "system", label: "Система", Icon: Monitor }
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={theme === id}
                  onClick={() => selectTheme(id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-small font-medium text-muted-foreground transition-[background-color,color] duration-150 hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-display tracking-tight text-balance">
              Kiiz UI, <em className="text-turquoise italic">Бирюза × Орнамент</em>
            </h1>
            <p className="max-w-2xl text-body-lg text-muted-foreground">
              Единые дизайн-токены (90 % чистый нейтрал · 8 % бирюза · 2 % орнаментальный красный),
              чистый CSS в <code className="font-mono text-code">/tokens.css</code> и реестр
              компонентов для <code className="font-mono text-code">shadcn</code> CLI.
            </p>
          </div>

          <div className="max-w-xl">
            <Code>{registryConfig}</Code>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-12 px-6 py-12">
        <Item
          name="theme"
          summary="Токены светлой темы и обсидиана, типографика Literata / Inter / JetBrains Mono и анимации kz-*."
        >
          <div className="space-y-6">
            <div className="flex flex-wrap gap-4">
              {swatches.map(({ cls, label }) => (
                <div key={label} className="space-y-1.5">
                  <div className={`size-12 rounded-lg border border-border ${cls}`} />
                  <p className="font-mono text-label text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 border-t border-border pt-5">
              <p className="font-display text-h1">
                font-display: Задеплой одной командой,{" "}
                <em className="text-turquoise italic">от кода до запуска</em>
              </p>
              {typeStyles.map((style) => (
                <p key={style} className={style}>
                  {style}: Деплой завершён · <span className="kz-tabular">0,5 vCPU · 512 МБ</span>
                </p>
              ))}
              <p className="font-mono text-code text-muted-foreground">
                text-code: kiiz deploy --runtime go
              </p>
            </div>
            <p className="text-small text-muted-foreground">
              Для проектов на чистом современном CSS без Tailwind подключайте{" "}
              <a href="/tokens.css" className="underline underline-offset-4">
                /tokens.css
              </a>
              .
            </p>
          </div>
        </Item>

        <Item
          name="brand-logo"
          summary="Фирменная плитка A4 (белый Мүйіз на орнаментально-красной плитке rx 30) и горизонтальный логотип с запечённой векторной типографикой Fraunces Soft."
        >
          <div className="flex flex-wrap items-center gap-8">
            <div className="space-y-2">
              <BrandLogo size="lg" />
              <p className="font-mono text-label text-muted-foreground">size=&quot;lg&quot;</p>
            </div>
            <div className="space-y-2">
              <BrandLogo size="md" />
              <p className="font-mono text-label text-muted-foreground">size=&quot;md&quot;</p>
            </div>
            <div className="space-y-2">
              <BrandLogo size="sm" />
              <p className="font-mono text-label text-muted-foreground">size=&quot;sm&quot;</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <BrandMark size="lg" label="Kiiz" />
                <BrandMark size="md" label="Kiiz" />
                <BrandMark size="sm" label="Kiiz" />
              </div>
              <p className="font-mono text-label text-muted-foreground">BrandMark (markOnly)</p>
            </div>
          </div>
        </Item>

        <Item
          name="button"
          summary="Единые кнопки-пилюли для всей системы: монохромный primary в консоли, мягкий малиновый destructive и тактильный brand-акцент на лендинге."
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Собрать</Button>
              <Button variant="secondary">Логи</Button>
              <Button variant="outline">Настройки</Button>
              <Button variant="ghost">Отмена</Button>
              <Button variant="destructive">Удалить</Button>
              <Button size="icon" aria-label="Добавить">
                <Plus />
              </Button>
              <Button variant="link">Документация</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <Button variant="brand" size="lg">
                Начать бесплатно <ArrowRight />
              </Button>
              <Button variant="brand">Запустить проект</Button>
              <span className="text-small text-muted-foreground">
                variant=&quot;brand&quot; — только для главных CTA на лендинге
              </span>
            </div>
          </div>
        </Item>

        <Item
          name="status-badge"
          summary="Семантические бейджи со стеклянным ободком и живыми индикаторами (ореол, мини-Шимай на сборке, ромб Тұмар, крестик ошибки и пунктир для «Скоро»)."
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge tone="ready">Готова</StatusBadge>
            <StatusBadge tone="ready">Подключён</StatusBadge>
            <StatusBadge tone="warning">Сборка</StatusBadge>
            <StatusBadge tone="info" className="font-mono">
              Go 1.24
            </StatusBadge>
            <StatusBadge tone="error">Ошибка сборки</StatusBadge>
            <StatusBadge tone="neutral">Скоро</StatusBadge>
          </div>
        </Item>

        <Item
          name="surface-card"
          summary="Карточки с тонкими границами для консоли и лёгким верхним переливом для лендинга."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <SurfaceCard glow="turquoise" density="editorial">
              <SurfaceCardHeader>
                <div className="space-y-1">
                  <SurfaceCardTitle>Данные в Казахстане</SurfaceCardTitle>
                  <SurfaceCardDescription>
                    Серверы, базы PostgreSQL 18 и бэкапы хранятся на территории РК.
                  </SurfaceCardDescription>
                </div>
                <StatusBadge tone="ready">Активно</StatusBadge>
              </SurfaceCardHeader>
              <SurfaceCardFooter>
                <span>Соответствие законам РК о ПДн</span>
              </SurfaceCardFooter>
            </SurfaceCard>

            <SurfaceCard>
              <SurfaceCardHeader>
                <div className="space-y-1">
                  <SurfaceCardTitle>Valkey 9.1 · Basic</SurfaceCardTitle>
                  <SurfaceCardDescription className="kz-tabular">
                    512 МБ кэш · 32 БД · Автоснапшоты
                  </SurfaceCardDescription>
                </div>
                <StatusBadge tone="ready">Готова</StatusBadge>
              </SurfaceCardHeader>
              <SurfaceCardFooter>
                <span className="font-mono text-code">shortener-kv</span>
                <Button variant="outline" size="sm">
                  Открыть
                </Button>
              </SurfaceCardFooter>
            </SurfaceCard>
          </div>
        </Item>

        <Item
          name="tabs"
          summary="Объёмная плавающая капсула в треке (в единой пластике с кнопками-пилюлями), бирюзовые иконки и счётчики, клавиатурная навигация."
        >
          <Tabs defaultValue="deploys">
            <TabsList aria-label="Разделы приложения">
              <TabsTrigger value="overview">
                <LayoutGrid aria-hidden="true" /> Обзор
              </TabsTrigger>
              <TabsTrigger value="deploys" count={12}>
                <Rocket aria-hidden="true" /> Деплои
              </TabsTrigger>
              <TabsTrigger value="network" count={2}>
                <Globe aria-hidden="true" /> Сеть
              </TabsTrigger>
              <TabsTrigger value="env" count={9}>
                <KeyRound aria-hidden="true" /> Переменные
              </TabsTrigger>
              <TabsTrigger value="settings">
                <Settings aria-hidden="true" /> Настройки
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-body text-muted-foreground">
                Процессы <code className="font-mono text-code">web 1/1</code>,{" "}
                <code className="font-mono text-code">worker 1/1</code> и задачи планировщика.
              </p>
            </TabsContent>
            <TabsContent value="deploys">
              <p className="text-body text-muted-foreground">
                История сборок, релизы и логи развёртывания.
              </p>
            </TabsContent>
            <TabsContent value="network">
              <p className="text-body text-muted-foreground">
                Пользовательские домены, 301-редирект и Cloudflare Edge.
              </p>
            </TabsContent>
            <TabsContent value="env">
              <p className="text-body text-muted-foreground">
                Переменные окружения, зашифрованные секреты и подставляемые ключи.
              </p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="text-body text-muted-foreground">
                Репозиторий, рантайм, процессы и опасная зона.
              </p>
            </TabsContent>
          </Tabs>
        </Item>

        <Item
          name="spinner"
          summary="Завиток орнамента для короткого ожидания; внутри кнопки наследует её цвет."
        >
          <div className="flex flex-wrap items-center gap-6">
            <Spinner delayed={false} />
            <Spinner size="md" delayed={false} />
            <Spinner size="lg" delayed={false} />
            <Spinner size="lg" label="Загрузка" />
            <Button disabled>
              <Spinner delayed={false} /> Сборка
            </Button>
            <Button variant="outline" disabled>
              <Spinner delayed={false} /> Сохранение
            </Button>
          </div>
        </Item>

        <Item name="loader" summary="Отрисовка орнамента для первой загрузки раздела или страницы.">
          <div className="flex flex-wrap items-center gap-12">
            <Loader delayed={false} />
            <Loader variant="cloud" delayed={false} />
          </div>
        </Item>

        <Item name="deploy-progress" summary="Пошаговый прогресс и полоса развёртывания.">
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
    </div>
  )
}
