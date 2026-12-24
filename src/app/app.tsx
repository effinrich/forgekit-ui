/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useMemo, useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"
import { BLOCK_REGISTRY } from "../shared/blocks/block-registry"
import { COMPONENT_REGISTRY } from "../shared/catalog/component-registry"
import { serializeDocsRoute } from "../shared/routing/docs-route"
import type { DocsRoute } from "../shared/types/design-system"
import { CommandPalette, Drawer, Spinner, Toc, type CommandPaletteAction } from "../shared/ui"
import { SIDEBAR_GUIDE_ITEMS, TOP_NAV_ITEMS, getTocItemsForRoute, isTopNavActive } from "./consts"
import { ErrorBoundary } from "./error-boundary"
import { useCommandPaletteShortcut, useDocsRoute, useTheme, useThemeBuilderConfig } from "./hooks"
import { DocsSidebarNav } from "./partials/docs-sidebar-nav"
import {
  bodyFrameStyles,
  brandButtonStyles,
  brandLogoImgStyles,
  brandMarkStyles,
  brandTitleStyles,
  desktopSidebarStyles,
  drawerBrandMarkStyles,
  drawerBrandRowStyles,
  iconAccent,
  iconMd,
  iconMuted,
  mainContentStyles,
  mainInnerNarrowStyles,
  mainInnerWideStyles,
  mobileMenuButtonStyles,
  rightTocRailStyles,
  routeFallbackStyles,
  shellStyles,
  sidebarStickyScrollStyles,
  themeToggleStyles,
  tocStickyStyles,
  topBarLeftStyles,
  topBarRightStyles,
  topBarStyles,
  topNavLinkActive,
  topNavLinkBase,
  topNavLinkIdle,
  topNavStyles
} from "./app-styles"

const AdoptView = lazy(() =>
  import("../features/adopt/adopt-view/adopt-view").then((m) => ({ default: m.AdoptView }))
)
const AiMcpView = lazy(() =>
  import("../features/ai-mcp/ai-mcp-view/ai-mcp-view").then((m) => ({ default: m.AiMcpView }))
)
const ApiDocsView = lazy(() =>
  import("../features/api-docs/api-docs-view/api-docs-view").then((m) => ({
    default: m.ApiDocsView
  }))
)
const ApiKeysView = lazy(() =>
  import("../features/api-keys/api-keys-view/api-keys-view").then((m) => ({
    default: m.ApiKeysView
  }))
)
const ArchitectureView = lazy(() =>
  import("../features/architecture/architecture-view/architecture-view").then((m) => ({
    default: m.ArchitectureView
  }))
)
const BlocksView = lazy(() =>
  import("../features/blocks/blocks-view/blocks-view").then((m) => ({ default: m.BlocksView }))
)
const CatalogView = lazy(() =>
  import("../features/catalog/catalog-view/catalog-view").then((m) => ({ default: m.CatalogView }))
)
const CommunityView = lazy(() =>
  import("../features/community/community-view/community-view").then((m) => ({
    default: m.CommunityView
  }))
)
const ComponentDocView = lazy(() =>
  import("../features/component-doc/component-doc-view/component-doc-view").then((m) => ({
    default: m.ComponentDocView
  }))
)
const DocsHomeView = lazy(() =>
  import("../features/docs-home/docs-home-view/docs-home-view").then((m) => ({
    default: m.DocsHomeView
  }))
)
const GettingStartedView = lazy(() =>
  import("../features/docs-home/getting-started-view/getting-started-view").then((m) => ({
    default: m.GettingStartedView
  }))
)
const PricingView = lazy(() =>
  import("../features/pricing/pricing-view/pricing-view").then((m) => ({ default: m.PricingView }))
)
const ThemeBuilderView = lazy(() =>
  import("../features/theme-builder/theme-builder-view/theme-builder-view").then((m) => ({
    default: m.ThemeBuilderView
  }))
)
const PaperView = lazy(() =>
  import("../features/paper/paper-view/paper-view").then((m) => ({ default: m.PaperView }))
)
const TokensView = lazy(() =>
  import("../features/tokens/tokens-view/tokens-view").then((m) => ({ default: m.TokensView }))
)

export default function App() {
  const { route, navigate } = useDocsRoute()
  const { theme, toggleTheme } = useTheme()
  const { config: themeConfig, setConfig: setThemeConfig } = useThemeBuilderConfig(
    route.kind === "themes"
  )
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  useCommandPaletteShortcut(() => setCommandOpen((prev) => !prev))

  const isLightTheme = theme === "light"
  const tocItems = getTocItemsForRoute(route)
  const isWideRoute =
    route.kind === "overview" ||
    route.kind === "blocks" ||
    route.kind === "themes" ||
    route.kind === "tokens" ||
    route.kind === "paper" ||
    route.kind === "adopt"

  const commandActions = useMemo<CommandPaletteAction[]>(() => {
    const guideActions: CommandPaletteAction[] = SIDEBAR_GUIDE_ITEMS.map((guide) => ({
      id: `guide:${guide.id}`,
      label: guide.label,
      group: "Docs"
    }))

    const blockActions: CommandPaletteAction[] = BLOCK_REGISTRY.map((block) => ({
      id: `block:${block.id}`,
      label: block.name,
      group: "Blocks"
    }))

    const componentActions: CommandPaletteAction[] = COMPONENT_REGISTRY.map((item) => ({
      id: `component:${item.id}`,
      label: item.name,
      group: item.category
    }))

    return [
      ...guideActions,
      { id: "action:toggle-theme", label: "Toggle Obsidian / Light Theme", group: "Theme" },
      ...blockActions,
      ...componentActions
    ]
  }, [])

  const handleNavigate = useCallback(
    (next: DocsRoute) => {
      navigate(next)
      setMobileNavOpen(false)
    },
    [navigate]
  )

  const handleCommandSelect = useCallback(
    (action: CommandPaletteAction) => {
      if (action.id === "action:toggle-theme") {
        toggleTheme()
        return
      }
      if (action.id.startsWith("block:")) {
        const blockId = action.id.slice("block:".length)
        handleNavigate({ kind: "blocks", blockId })
        return
      }
      if (action.id.startsWith("component:")) {
        const componentId = action.id.slice("component:".length)
        handleNavigate({ kind: "component", componentId })
        return
      }
      if (action.id.startsWith("guide:")) {
        const guideId = action.id.slice("guide:".length)
        const guide = SIDEBAR_GUIDE_ITEMS.find((item) => item.id === guideId)
        if (guide) {
          handleNavigate(guide.route)
        }
      }
    },
    [handleNavigate, toggleTheme]
  )

  return (
    <div className={shellStyles}>
      <header className={topBarStyles}>
        <div className={topBarLeftStyles}>
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobileNavOpen(true)}
            className={mobileMenuButtonStyles}
          >
            <Menu className={iconMd} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleNavigate({ kind: "home" })}
            className={brandButtonStyles}
          >
            <span className={brandMarkStyles} aria-hidden="true">
              <img
                src="/forgekit-logo.jpg"
                alt=""
                width={32}
                height={32}
                decoding="async"
                referrerPolicy="no-referrer"
                className={brandLogoImgStyles}
              />
            </span>
            <span className={brandTitleStyles}>ForgeKit UI</span>
          </button>
        </div>

        <nav aria-label="Primary sections" className={topNavStyles}>
          {TOP_NAV_ITEMS.map((item) => {
            const active = isTopNavActive(item.id, route)
            return (
              <a
                key={item.id}
                href={serializeDocsRoute(item.route)}
                target="_self"
                aria-current={active ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  handleNavigate(item.route)
                }}
                className={`${topNavLinkBase} ${active ? topNavLinkActive : topNavLinkIdle}`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className={topBarRightStyles}>
          <CommandPalette
            actions={commandActions}
            onSelectAction={handleCommandSelect}
            triggerLabel="Search docs"
            open={commandOpen}
            onOpenChange={setCommandOpen}
          />

          <button
            type="button"
            aria-pressed={isLightTheme}
            aria-label={
              isLightTheme ? "Switch to Obsidian dark theme" : "Switch to high-contrast light theme"
            }
            onClick={toggleTheme}
            className={themeToggleStyles}
          >
            {isLightTheme ? (
              <>
                <Moon className={iconMuted} aria-hidden="true" />
                <span>Obsidian</span>
              </>
            ) : (
              <>
                <Sun className={iconAccent} aria-hidden="true" />
                <span>Light</span>
              </>
            )}
          </button>
        </div>
      </header>

      <Drawer.Root
        placement="left"
        size="sm"
        open={mobileNavOpen}
        onOpenChange={(details) => setMobileNavOpen(details.open)}
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content aria-label="Mobile documentation navigation">
            <Drawer.Header>
              <Drawer.Title>
                <span className={drawerBrandRowStyles}>
                  <span className={drawerBrandMarkStyles} aria-hidden="true">
                    <img
                      src="/forgekit-logo.jpg"
                      alt=""
                      width={32}
                      height={32}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={brandLogoImgStyles}
                    />
                  </span>
                  <span>ForgeKit UI</span>
                </span>
              </Drawer.Title>
              <Drawer.Description>85 Ark UI v5 + Panda CSS v2 components</Drawer.Description>
              <Drawer.CloseTrigger aria-label="Close navigation menu">
                <X className={iconMd} aria-hidden="true" />
              </Drawer.CloseTrigger>
            </Drawer.Header>
            <Drawer.Body>
              <DocsSidebarNav route={route} onNavigate={handleNavigate} />
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>

      <div className={bodyFrameStyles}>
        <aside className={desktopSidebarStyles}>
          <div className={sidebarStickyScrollStyles}>
            <DocsSidebarNav route={route} onNavigate={handleNavigate} />
          </div>
        </aside>

        <main className={mainContentStyles}>
          <div className={isWideRoute ? mainInnerWideStyles : mainInnerNarrowStyles}>
            <ErrorBoundary key={serializeDocsRoute(route)}>
              <Suspense
                fallback={
                  <div className={routeFallbackStyles} aria-busy="true">
                    <Spinner size="md" label="Loading page" />
                  </div>
                }
              >
                {route.kind === "home" && <DocsHomeView onNavigate={handleNavigate} />}
                {route.kind === "getting-started" && (
                  <GettingStartedView onNavigate={handleNavigate} />
                )}
                {route.kind === "overview" && (
                  <CatalogView
                    key={route.category ?? "default"}
                    initialCategory={route.category}
                    onSelectComponent={(componentId) =>
                      handleNavigate({ kind: "component", componentId })
                    }
                  />
                )}
                {route.kind === "component" && (
                  <ComponentDocView
                    key={route.componentId}
                    componentId={route.componentId}
                    onNavigate={handleNavigate}
                  />
                )}
                {route.kind === "blocks" && (
                  <BlocksView selectedBlockId={route.blockId} onNavigate={handleNavigate} />
                )}
                {route.kind === "tokens" && <TokensView />}
                {route.kind === "architecture" && <ArchitectureView />}
                {route.kind === "themes" && (
                  <ThemeBuilderView config={themeConfig} onChange={setThemeConfig} />
                )}
                {route.kind === "adopt" && (
                  <AdoptView
                    onNavigate={handleNavigate}
                    onApplyTheme={(next) => {
                      setThemeConfig(next)
                      handleNavigate({ kind: "themes" })
                    }}
                  />
                )}
                {route.kind === "paper" && <PaperView onNavigate={handleNavigate} />}
                {route.kind === "ai-mcp" && <AiMcpView />}
                {route.kind === "community" && <CommunityView />}
                {route.kind === "pricing" && <PricingView onNavigate={handleNavigate} />}
                {route.kind === "docs-api" && <ApiDocsView onNavigate={handleNavigate} />}
                {route.kind === "keys" && <ApiKeysView onNavigate={handleNavigate} />}
              </Suspense>
            </ErrorBoundary>
          </div>
        </main>

        {tocItems.length > 0 && (
          <aside className={rightTocRailStyles}>
            <div className={tocStickyStyles}>
              <Toc.Root items={tocItems}>
                <Toc.Nav aria-label="On this page">
                  <Toc.Title>On This Page</Toc.Title>
                  <Toc.List>
                    {tocItems.map((item) => (
                      <Toc.Item key={item.value} item={item}>
                        <Toc.Link
                          href={`#${item.value}`}
                          onClick={(event) => {
                            event.preventDefault()
                            document
                              .getElementById(item.value)
                              ?.scrollIntoView({ behavior: "smooth" })
                          }}
                        >
                          {item.label}
                        </Toc.Link>
                      </Toc.Item>
                    ))}
                  </Toc.List>
                </Toc.Nav>
              </Toc.Root>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
