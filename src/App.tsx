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

import "./app.css"
import {
  BrandLogo,
  BrandMark,
  Button,
  DeployProgress,
  Loader,
  Spinner,
  StatusBadge,
  SurfaceCard,
  SurfaceCardContent,
  SurfaceCardDescription,
  SurfaceCardFooter,
  SurfaceCardHeader,
  SurfaceCardTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "./index"
import { applyThemeChoice, type ThemeChoice } from "./main"

const installSnippet = `import "@seithq/kiiz-ui/kiiz.css"
import { BrandLogo, Button, StatusBadge, Tabs } from "@seithq/kiiz-ui"`

const swatches = [
  { token: "var(--background)", label: "background" },
  { token: "var(--card)", label: "card" },
  { token: "var(--secondary)", label: "secondary" },
  { token: "var(--primary)", label: "primary" },
  { token: "var(--turquoise)", label: "turquoise" },
  { token: "var(--turquoise-soft)", label: "turquoise-soft" },
  { token: "var(--brand)", label: "brand" },
  { token: "var(--status-ready)", label: "status-ready" },
  { token: "var(--destructive)", label: "destructive" }
]

const typeStyles = [
  { cls: "kz-h1", label: ".kz-h1" },
  { cls: "kz-h2", label: ".kz-h2" },
  { cls: "kz-h3", label: ".kz-h3" },
  { cls: "kz-body-lg", label: ".kz-body-lg" },
  { cls: "kz-body", label: ".kz-body" },
  { cls: "kz-small", label: ".kz-small" }
]

function Code({ children }: { children: string }) {
  return (
    <pre className="preview-code">
      <code>{children}</code>
    </pre>
  )
}

function Item({
  name,
  summary,
  usage,
  children
}: {
  name: string
  summary: string
  usage: string
  children: ReactNode
}) {
  return (
    <section className="preview-item">
      <header>
        <h2>{name}</h2>
        <p>{summary}</p>
      </header>
      <SurfaceCard>
        <SurfaceCardContent>{children}</SurfaceCardContent>
      </SurfaceCard>
      <Code>{usage}</Code>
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
    <div className="preview-shell">
      <header className="preview-hero">
        <div className="preview-container preview-hero-inner">
          <div className="preview-topbar">
            <div className="preview-brand-row">
              <BrandLogo size="md" />
              <span className="preview-host">ui.kiiz.cloud</span>
            </div>

            <div role="group" aria-label="Тема оформления" className="preview-theme-switch">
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
                >
                  <Icon aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="preview-hero-copy">
            <h1>
              Kiiz UI, <em>Бирюза × Орнамент</em>
            </h1>
            <p>
              Единая дизайн-система на чистом современном CSS (90 % нейтрали · 8 % бирюза · 2 %
              орнаментальный красный): без Tailwind, без registry и без utility-мусора.
            </p>
          </div>

          <Code>{installSnippet}</Code>
        </div>
      </header>

      <main className="preview-container preview-main">
        <Item
          name="tokens"
          summary="Токены светлой темы и обсидиана, типографика Literata / Inter / JetBrains Mono и чистые CSS-сборки /tokens.css и /kiiz.css."
          usage='@import "@seithq/kiiz-ui/tokens.css";'
        >
          <div className="preview-stack">
            <div className="preview-swatches">
              {swatches.map(({ token, label }) => (
                <figure key={label} className="preview-swatch">
                  <span style={{ background: token }} />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>

            <div className="preview-type-scale">
              <p className="preview-display-sample">
                .kz-display: Задеплой одной командой, <em>от кода до запуска</em>
              </p>
              {typeStyles.map(({ cls, label }) => (
                <p key={cls} className={cls}>
                  {label}: Деплой завершён · <span className="kz-tabular">0,5 vCPU · 512 МБ</span>
                </p>
              ))}
              <p className="kz-code preview-muted">.kz-code: kiiz deploy --runtime go</p>
            </div>

            <p className="preview-muted">
              Статические бандлы без сборщика:{" "}
              <a href="/kiiz.css" className="kz-code">
                /kiiz.css
              </a>
              ,{" "}
              <a href="/tokens.css" className="kz-code">
                /tokens.css
              </a>{" "}
              и{" "}
              <a href="/components.css" className="kz-code">
                /components.css
              </a>
              .
            </p>
          </div>
        </Item>

        <Item
          name="brand-logo"
          summary="Плитка A4 (белый Мүйіз на орнаментально-красной плитке rx 30) и горизонтальный логотип с запечённой векторной типографикой Fraunces Soft."
          usage='import { BrandLogo, BrandMark } from "@seithq/kiiz-ui"'
        >
          <div className="preview-row preview-row--spacious">
            <figure className="preview-figure">
              <BrandLogo size="lg" />
              <figcaption>size=&quot;lg&quot;</figcaption>
            </figure>
            <figure className="preview-figure">
              <BrandLogo size="md" />
              <figcaption>size=&quot;md&quot;</figcaption>
            </figure>
            <figure className="preview-figure">
              <BrandLogo size="sm" />
              <figcaption>size=&quot;sm&quot;</figcaption>
            </figure>
            <figure className="preview-figure">
              <div className="preview-row">
                <BrandMark size="lg" label="Kiiz" />
                <BrandMark size="md" label="Kiiz" />
                <BrandMark size="sm" label="Kiiz" />
              </div>
              <figcaption>BrandMark (markOnly)</figcaption>
            </figure>
          </div>
        </Item>

        <Item
          name="button"
          summary="Единые кнопки-пилюли на чистом CSS (.kz-btn): монохромный primary в консоли, мягкий малиновый destructive и тактильный brand-акцент на лендинге."
          usage='<button class="kz-btn kz-btn--brand kz-btn--lg">Начать бесплатно</button>'
        >
          <div className="preview-stack">
            <div className="preview-row">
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
            <div className="preview-row preview-divider">
              <Button variant="brand" size="lg">
                Начать бесплатно <ArrowRight />
              </Button>
              <Button variant="brand">Запустить проект</Button>
              <span className="preview-muted">
                variant=&quot;brand&quot; — только для главных CTA на лендинге
              </span>
            </div>
          </div>
        </Item>

        <Item
          name="status-badge"
          summary="Семантические бейджи (.kz-badge) со стеклянным ободком и живыми индикаторами: ореол, мини-Шимай на сборке, ромб Тұмар, крестик и пунктир для «Скоро»."
          usage='<StatusBadge tone="ready">Готова</StatusBadge>'
        >
          <div className="preview-row">
            <StatusBadge tone="ready">Готова</StatusBadge>
            <StatusBadge tone="ready">Подключён</StatusBadge>
            <StatusBadge tone="warning">Сборка</StatusBadge>
            <StatusBadge tone="info" className="kz-code">
              Go 1.24
            </StatusBadge>
            <StatusBadge tone="error">Ошибка сборки</StatusBadge>
            <StatusBadge tone="neutral">Скоро</StatusBadge>
          </div>
        </Item>

        <Item
          name="surface-card"
          summary="Семантические карточки (<article class='kz-card'>) с тонкими границами для консоли и лёгким верхним переливом для лендинга."
          usage='<SurfaceCard glow="turquoise" density="editorial">…</SurfaceCard>'
        >
          <div className="preview-cards-grid">
            <SurfaceCard glow="turquoise" density="editorial">
              <SurfaceCardHeader>
                <div>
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
                <div>
                  <SurfaceCardTitle>Valkey 9.1 · Basic</SurfaceCardTitle>
                  <SurfaceCardDescription className="kz-tabular">
                    512 МБ кэш · 32 БД · Автоснапшоты
                  </SurfaceCardDescription>
                </div>
                <StatusBadge tone="ready">Готова</StatusBadge>
              </SurfaceCardHeader>
              <SurfaceCardFooter>
                <span className="kz-code">shortener-kv</span>
                <Button variant="outline" size="sm">
                  Открыть
                </Button>
              </SurfaceCardFooter>
            </SurfaceCard>
          </div>
        </Item>

        <Item
          name="tabs"
          summary="Объёмная плавающая капсула в треке (.kz-tabs) с бирюзовыми иконками, счётчиками и клавиатурной навигацией."
          usage='<Tabs defaultValue="deploys"><TabsList>…</TabsList></Tabs>'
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
              <p className="preview-muted">
                Процессы <code className="kz-code">web 1/1</code>,{" "}
                <code className="kz-code">worker 1/1</code> и задачи планировщика.
              </p>
            </TabsContent>
            <TabsContent value="deploys">
              <p className="preview-muted">История сборок, релизы и логи развёртывания.</p>
            </TabsContent>
            <TabsContent value="network">
              <p className="preview-muted">
                Пользовательские домены, 301-редирект и Cloudflare Edge.
              </p>
            </TabsContent>
            <TabsContent value="env">
              <p className="preview-muted">
                Переменные окружения, зашифрованные секреты и подставляемые ключи.
              </p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="preview-muted">Репозиторий, рантайм, процессы и опасная зона.</p>
            </TabsContent>
          </Tabs>
        </Item>

        <Item
          name="spinner"
          summary="Бирюзовый завиток орнамента Шимай для короткого ожидания; внутри кнопки наследует её цвет."
          usage='<Spinner size="md" />'
        >
          <div className="preview-row preview-row--spacious">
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

        <Item
          name="loader"
          summary="Отрисовка орнамента для первой загрузки раздела или страницы."
          usage='<Loader variant="cloud" />'
        >
          <div className="preview-row preview-row--spacious">
            <Loader delayed={false} />
            <Loader variant="cloud" delayed={false} />
          </div>
        </Item>

        <Item
          name="deploy-progress"
          summary="Прогресс деплоя: бирюзовые шаги и рулон войлока на нативном CSS @property --v."
          usage='<DeployProgress variant="bar" value={65} />'
        >
          <div className="preview-stack">
            <div className="preview-progress-row">
              <div className="preview-progress-item">
                <DeployProgress done={2} />
                <span>шаг 3 из 5</span>
              </div>
              <div className="preview-progress-item">
                <DeployProgress done={2} failed />
                <span>ошибка на шаге 3</span>
              </div>
              <div className="preview-progress-item">
                <DeployProgress done={5} />
                <span>готово</span>
              </div>
            </div>
            <div className="preview-progress-row">
              <div className="preview-progress-item">
                <DeployProgress variant="bar" />
                <span>идёт сборка</span>
              </div>
              <div className="preview-progress-item">
                <DeployProgress variant="bar" value={65} />
                <span className="kz-tabular">65 %</span>
              </div>
              <div className="preview-progress-item">
                <DeployProgress variant="bar" value={65} failed />
                <span>ошибка</span>
              </div>
            </div>
          </div>
        </Item>
      </main>
    </div>
  )
}
