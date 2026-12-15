/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useMemo, useState } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"
import { css } from "styled-system/css"
import { AiMcpView } from "../features/ai-mcp/ai-mcp-view/ai-mcp-view"
import { ApiDocsView } from "../features/api-docs/api-docs-view/api-docs-view"
import { ApiKeysView } from "../features/api-keys/api-keys-view/api-keys-view"
import { ArchitectureView } from "../features/architecture/architecture-view/architecture-view"
import { BlocksView } from "../features/blocks/blocks-view/blocks-view"
import { CatalogView } from "../features/catalog/catalog-view/catalog-view"
import { CommunityView } from "../features/community/community-view/community-view"
import { ComponentDocView } from "../features/component-doc/component-doc-view/component-doc-view"
import { DocsHomeView } from "../features/docs-home/docs-home-view/docs-home-view"
import { GettingStartedView } from "../features/docs-home/getting-started-view/getting-started-view"
import { PaperView } from "../features/paper/paper-view/paper-view"
import { PricingView } from "../features/pricing/pricing-view/pricing-view"
import { ThemeBuilderView } from "../features/theme-builder/theme-builder-view/theme-builder-view"
import { TokensView } from "../features/tokens/tokens-view/tokens-view"
import { BLOCK_REGISTRY } from "../shared/blocks/block-registry"
import { COMPONENT_REGISTRY } from "../shared/catalog/component-registry"
import { serializeDocsRoute } from "../shared/routing/docs-route"
import type { DocsRoute } from "../shared/types/design-system"
import { CommandPalette, Drawer, Toc, type CommandPaletteAction } from "../shared/ui"
import { SIDEBAR_GUIDE_ITEMS, TOP_NAV_ITEMS, getTocItemsForRoute, isTopNavActive } from "./consts"
import { useCommandPaletteShortcut, useDocsRoute, useTheme, useThemeBuilderConfig } from "./hooks"
import { DocsSidebarNav } from "./partials/docs-sidebar-nav"

const shellStyles = css({
  display: "flex",
  flexDirection: "column",
  minH: "100vh",
  bg: "bg.canvas",
  color: "fg.default"
})

const topBarStyles = css({
  position: "sticky",
  top: "0",
  zIndex: "30",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
  h: "14",
  px: { base: "4", sm: "6" },
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  bg: "bg.canvas"
})

const topBarLeftStyles = css({
  display: "flex",
  alignItems: "center",
  gap: "3",
  flexShrink: 0
})

const brandButtonStyles = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  bg: "transparent",
  border: "none",
  p: "0",
  cursor: "pointer",
  whiteSpace: "nowrap",
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "3px",
    borderRadius: "sm"
  }
})

const brandMarkStyles = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  h: "8",
  w: "8",
  borderRadius: "md",
  overflow: "hidden",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  flexShrink: 0
})

const brandLogoImgStyles = css({
  display: "block",
  h: "full",
  w: "full",
  objectFit: "cover"
})

const drawerBrandRowStyles = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2"
})

const drawerBrandMarkStyles = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  h: "6",
  w: "6",
  borderRadius: "sm",
  overflow: "hidden",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  flexShrink: 0
})

const brandTitleStyles = css({
  fontFamily: "display",
  fontSize: "sm",
  fontWeight: "700",
  color: "fg.strong",
  letterSpacing: "-0.02em",
  whiteSpace: "nowrap"
})

const topNavStyles = css({
  display: { base: "none", md: "flex" },
  alignItems: "center",
  gap: "1"
})

const topNavLinkBase = css({
  display: "inline-flex",
  alignItems: "center",
  h: "10",
  px: "3",
  borderRadius: "sm",
  fontSize: "xs",
  fontWeight: "500",
  lineHeight: "1",
  textDecoration: "none",
  whiteSpace: "nowrap",
  flexShrink: 0,
  transition: "background-color 140ms ease, color 140ms ease",
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px"
  }
})

const topNavLinkActive = css({
  bg: "bg.subtle",
  color: "fg.strong",
  fontWeight: "600"
})

const topNavLinkIdle = css({
  color: "fg.muted",
  _hover: { bg: "bg.subtle", color: "fg.strong" }
})

const topBarRightStyles = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  flexShrink: 0
})

const mobileMenuButtonStyles = css({
  display: { base: "inline-flex", lg: "none" },
  alignItems: "center",
  justifyContent: "center",
  p: "1.5",
  borderRadius: "sm",
  color: "fg.muted",
  bg: "transparent",
  border: "none",
  cursor: "pointer",
  _hover: { bg: "bg.subtle", color: "fg.strong" }
})

const themeToggleStyles = css({
  display: "inline-flex",
  alignItems: "center",
  h: "10",
  gap: "2",
  flexShrink: 0,
  whiteSpace: "nowrap",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  px: "3",
  fontSize: "xs",
  fontWeight: "500",
  lineHeight: "1",
  color: "fg.default",
  cursor: "pointer",
  transition: "background-color 140ms ease, border-color 140ms ease",
  _hover: {
    borderColor: "border.strong",
    bg: "bg.subtle"
  },
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px"
  }
})

const bodyFrameStyles = css({
  display: "flex",
  flex: "1",
  w: "full",
  maxW: "96rem",
  mx: "auto",
  minH: "calc(100vh - 3.5rem)"
})

const desktopSidebarStyles = css({
  display: { base: "none", lg: "block" },
  w: "64",
  flexShrink: 0,
  borderRightWidth: "1px",
  borderRightStyle: "solid",
  borderRightColor: "border.default",
  bg: "bg.panel"
})

const sidebarStickyScrollStyles = css({
  position: "sticky",
  top: "14",
  h: "calc(100vh - 3.5rem)",
  overflowY: "auto"
})

const mainContentStyles = css({
  flex: "1",
  minW: "0",
  px: { base: "4", sm: "6", lg: "10" },
  py: { base: "6", lg: "8" }
})

const mainInnerNarrowStyles = css({
  w: "full",
  maxW: "5xl",
  mx: "auto"
})

const mainInnerWideStyles = css({
  w: "full",
  maxW: "7xl",
  mx: "auto"
})

const rightTocRailStyles = css({
  display: { base: "none", xl: "block" },
  w: "14rem",
  flexShrink: 0,
  borderLeftWidth: "1px",
  borderLeftStyle: "solid",
  borderLeftColor: "border.default"
})

const tocStickyStyles = css({
  position: "sticky",
  top: "14",
  p: "5"
})

const iconMd = css({ h: "4", w: "4", flexShrink: 0 })
const iconAccent = css({ h: "3.5", w: "3.5", flexShrink: 0, color: "accent.hover" })
const iconMuted = css({ h: "3.5", w: "3.5", flexShrink: 0, color: "fg.muted" })

export default function App() {
  const { route, navigate } = useDocsRoute()
  const { theme, toggleTheme } = useTheme()
  const { config: themeConfig, setConfig: setThemeConfig } = useThemeBuilderConfig(
    route.kind === "themes"
  )
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  const toggleCommandPalette = useCallback(() => {
    setCommandOpen((prev) => !prev)
  }, [])

  useCommandPaletteShortcut(toggleCommandPalette)

  const isLightTheme = theme === "light"
  const tocItems = getTocItemsForRoute(route)
  const isWideRoute =
    route.kind === "overview" ||
    route.kind === "blocks" ||
    route.kind === "themes" ||
    route.kind === "tokens" ||
    route.kind === "paper"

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
            {route.kind === "home" && <DocsHomeView onNavigate={handleNavigate} />}
            {route.kind === "getting-started" && <GettingStartedView onNavigate={handleNavigate} />}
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
            {route.kind === "paper" && <PaperView onNavigate={handleNavigate} />}
            {route.kind === "architecture" && <ArchitectureView />}
            {route.kind === "themes" && (
              <ThemeBuilderView config={themeConfig} onChange={setThemeConfig} />
            )}
            {route.kind === "ai-mcp" && <AiMcpView />}
            {route.kind === "community" && <CommunityView />}
            {route.kind === "pricing" && <PricingView onNavigate={handleNavigate} />}
            {route.kind === "docs-api" && <ApiDocsView onNavigate={handleNavigate} />}
            {route.kind === "keys" && <ApiKeysView onNavigate={handleNavigate} />}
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
