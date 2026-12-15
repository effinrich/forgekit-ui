import { Check, GripHorizontal, Search, X } from "lucide-react"
import { css } from "styled-system/css"
import {
  Button,
  Kbd,
  alertDialogRecipe,
  commandPaletteRecipe,
  contextMenuRecipe,
  dialogRecipe,
  drawerRecipe,
  floatingPanelRecipe,
  hoverCardRecipe,
  menuRecipe,
  popoverRecipe,
  sheetRecipe,
  toastRecipe,
  tooltipRecipe,
  tourRecipe
} from "../ui"

const FLOATING_OVERLAY_IDS = new Set([
  "dialog",
  "alert-dialog",
  "drawer",
  "sheet",
  "tour",
  "popover",
  "tooltip",
  "hover-card",
  "menu",
  "context-menu",
  "command-palette",
  "floating-panel",
  "toast"
])

export function isFloatingOverlaySpecimen(componentId: string): boolean {
  return FLOATING_OVERLAY_IDS.has(componentId)
}

const stackWrap = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "2.5",
  w: "full"
})

const footerRow = css({
  mt: "4",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: "2"
})

const iconSm = css({ w: "3.5", h: "3.5" })
const iconMd = css({ w: "4", h: "4" })
const hoverTitle = css({ fontSize: "xs", fontWeight: "600", color: "fg.strong" })
const hoverBody = css({ mt: "1", fontSize: "xs", color: "fg.muted", lineHeight: "1.5" })
const shortcutMono = css({ fontFamily: "mono", fontSize: "2xs", color: "fg.subtle" })
const drawerFrameOverride = css({ w: "full", maxW: "md", borderWidth: "1px", borderRadius: "md" })
const tourActionsRow = css({ display: "flex", alignItems: "center", gap: "2" })

export interface PaperOverlaySpecimenProps {
  componentId: string
}

export function PaperOverlaySpecimen({ componentId }: PaperOverlaySpecimenProps) {
  switch (componentId) {
    case "dialog": {
      const classes = dialogRecipe()
      return (
        <div className={classes.content}>
          <h4 className={classes.title}>Preset Verification</h4>
          <p className={classes.description}>
            All 85 ForgeKit components compile cleanly under Panda CSS v2 without inline styles.
          </p>
          <div className={footerRow}>
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button variant="solid" size="sm">
              Confirm
            </Button>
          </div>
          <span className={classes.closeTrigger} aria-hidden="true">
            <X className={iconMd} />
          </span>
        </div>
      )
    }
    case "alert-dialog": {
      const classes = alertDialogRecipe()
      return (
        <div className={classes.content}>
          <h4 className={classes.title}>Delete custom theme preset?</h4>
          <p className={classes.description}>
            Destructive actions require explicit confirmation before removing saved token overrides.
          </p>
          <div className={classes.footer}>
            <span className={classes.cancelTrigger}>Cancel</span>
            <span className={classes.actionTrigger}>Confirm Delete</span>
          </div>
        </div>
      )
    }
    case "drawer": {
      const classes = drawerRecipe({ placement: "right", size: "sm" })
      return (
        <div className={`${classes.content} ${drawerFrameOverride}`}>
          <div className={classes.header}>
            <h4 className={classes.title}>Audit Record Inspector</h4>
            <p className={classes.description}>Slide-over panel surface bound to bg.panel</p>
          </div>
          <div className={classes.body}>
            Placement and width variants resolve purely from Panda slot recipes.
          </div>
          <span className={classes.closeTrigger} aria-hidden="true">
            <X className={iconSm} />
          </span>
        </div>
      )
    }
    case "sheet": {
      const classes = sheetRecipe()
      return (
        <div className={classes.content}>
          <div className={classes.handle} aria-hidden="true" />
          <div className={classes.header}>
            <h4 className={classes.title}>Export Token Bundle</h4>
            <p className={classes.description}>W3C DTCG JSON and CSS variables</p>
          </div>
          <div className={classes.body}>
            Includes Obsidian Dark and Alabaster Light semantic modes.
          </div>
          <div className={classes.footer}>
            <Button variant="outline" size="sm">
              Dismiss
            </Button>
            <Button variant="solid" size="sm">
              Export
            </Button>
          </div>
        </div>
      )
    }
    case "popover": {
      const classes = popoverRecipe()
      return (
        <div className={stackWrap}>
          <span className={classes.trigger}>Inspect Token</span>
          <div className={classes.content}>
            <h4 className={classes.title}>bg.panel</h4>
            <p className={classes.description}>
              Resolves to obsidian.900 (#11161d) in dark mode and alabaster.0 (#ffffff) in light
              mode.
            </p>
            <span className={classes.closeTrigger} aria-hidden="true">
              <X className={iconSm} />
            </span>
          </div>
        </div>
      )
    }
    case "tooltip": {
      const classes = tooltipRecipe()
      return (
        <div className={stackWrap}>
          <span className={classes.trigger}>Hover target</span>
          <div className={classes.content}>Statically extracted via Panda CSS v2</div>
        </div>
      )
    }
    case "hover-card": {
      const classes = hoverCardRecipe()
      return (
        <div className={stackWrap}>
          <span className={classes.trigger}>@ark-ui/react@5.40</span>
          <div className={classes.content}>
            <p className={hoverTitle}>Ark UI v5 State Machines</p>
            <p className={hoverBody}>
              Headless Zag.js keyboard navigation, focus restoration, and WAI-ARIA attributes.
            </p>
          </div>
        </div>
      )
    }
    case "menu": {
      const classes = menuRecipe()
      return (
        <div className={stackWrap}>
          <span className={classes.trigger}>Run Command</span>
          <div className={classes.content}>
            <div className={classes.itemGroup}>
              <div className={classes.itemGroupLabel}>Token Pipeline</div>
              <div className={classes.item} data-highlighted="">
                <span>Export Paper Tokens</span>
                <span className={shortcutMono}>⌘E</span>
              </div>
              <div className={classes.item}>
                <span>Generate Panda CSS</span>
                <span className={shortcutMono}>⌘P</span>
              </div>
            </div>
            <hr className={classes.separator} />
            <div className={classes.item}>
              <span>Start ForgeKit MCP</span>
              <span className={shortcutMono}>⌘M</span>
            </div>
          </div>
        </div>
      )
    }
    case "context-menu": {
      const classes = contextMenuRecipe()
      return (
        <div className={stackWrap}>
          <div className={classes.content}>
            <div className={classes.itemGroupLabel}>Canvas Layer</div>
            <div className={classes.item} data-highlighted="">
              <span className={classes.itemText}>Copy CSS Variable</span>
            </div>
            <hr className={classes.separator} />
            <div className={classes.checkboxItem}>
              <span className={classes.itemText}>Show 8px Hairline Grid</span>
              <span className={classes.itemIndicator}>
                <Check className={iconSm} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      )
    }
    case "command-palette": {
      const classes = commandPaletteRecipe()
      return (
        <div className={classes.content}>
          <div className={classes.searchRow}>
            <Search className={iconSm} aria-hidden="true" />
            <span className={classes.searchInput}>Filter components, blocks, and tokens...</span>
            <Kbd>⌘K</Kbd>
          </div>
          <div className={classes.list}>
            <div className={classes.item} data-highlighted="">
              <span className={classes.itemLabel}>Paper Design System Canvas</span>
              <span className={classes.itemGroup}>Docs</span>
            </div>
            <div className={classes.item}>
              <span className={classes.itemLabel}>Toggle Obsidian / Light Theme</span>
              <span className={classes.itemGroup}>Theme</span>
            </div>
          </div>
        </div>
      )
    }
    case "floating-panel": {
      const classes = floatingPanelRecipe()
      return (
        <div className={classes.content}>
          <div className={classes.header}>
            <div className={classes.dragTrigger}>
              <GripHorizontal className={iconSm} aria-hidden="true" />
              <h4 className={classes.title}>Token Inspector</h4>
            </div>
            <div className={classes.control}>
              <span className={classes.closeTrigger} aria-hidden="true">
                <X className={iconSm} />
              </span>
            </div>
          </div>
          <div className={classes.body}>
            Draggable floating tool surface styled with border.strong and elevated shadow.
          </div>
        </div>
      )
    }
    case "tour": {
      const classes = tourRecipe()
      return (
        <div className={classes.content}>
          <h4 className={classes.title}>ForgeKit Guided Tour</h4>
          <p className={classes.description}>
            Step through 85 components and 143 typed tokens across dual semantic themes.
          </p>
          <div className={classes.control}>
            <span className={classes.progressText}>Step 1 of 3</span>
            <div className={tourActionsRow}>
              <span className={classes.actionTrigger}>Next</span>
            </div>
          </div>
          <span className={classes.closeTrigger} aria-hidden="true">
            <X className={iconSm} />
          </span>
        </div>
      )
    }
    case "toast": {
      const classes = toastRecipe()
      return (
        <div className={classes.root} data-type="success">
          <div className={classes.title}>Tokens synchronized</div>
          <div className={classes.description}>
            143 tokens exported cleanly with zero drift against tokens.lock.json.
          </div>
          <span className={classes.closeTrigger} aria-hidden="true">
            <X className={iconSm} />
          </span>
        </div>
      )
    }
    default:
      return null
  }
}
