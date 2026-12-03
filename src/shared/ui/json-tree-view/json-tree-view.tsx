import { JsonTreeView as ArkJsonTreeView } from "@ark-ui/react/json-tree-view"
import { ChevronRight } from "lucide-react"
import { sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const jsonTreeViewRecipe = sva({
  slots: ["root", "tree"],
  base: {
    root: {
      width: "100%",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      p: "3",
      fontFamily: "mono",
      fontSize: "xs",
      lineHeight: "1.6",
      color: "fg.default",
      overflowX: "auto",
    },
    tree: {
      display: "flex",
      flexDirection: "column",
      gap: "0.5",
      '& [data-part="branch-control"], & [data-part="item"]': {
        display: "flex",
        alignItems: "center",
        gap: "1.5",
        py: "0.5",
        px: "1.5",
        borderRadius: "xs",
        cursor: "pointer",
        _hover: { bg: "bg.subtle" },
      },
      '& [data-part="branch-content"]': {
        pl: "4",
        borderLeftWidth: "1px",
        borderLeftStyle: "solid",
        borderLeftColor: "border.subtle",
        ml: "2",
      },
      '& [data-part="branch-indicator"]': {
        display: "inline-flex",
        alignItems: "center",
        color: "fg.subtle",
        transition: "transform 140ms ease",
        '&[data-state="open"]': { transform: "rotate(90deg)" },
      },
      '& [data-kind="key"]': {
        color: "fg.strong",
        fontWeight: "600",
      },
      '& [data-type="string"]': {
        color: "accent.hover",
      },
      '& [data-type="number"]': {
        color: "status.amber.fg",
      },
      '& [data-type="boolean"]': {
        color: "status.emerald.fg",
      },
      '& [data-type="null"]': {
        color: "status.crimson.fg",
      },
    },
  },
})

const { withProvider, withContext } = createSlotRecipeContext(jsonTreeViewRecipe)

const Root = withProvider(ArkJsonTreeView.Root, "root")
const Tree = withContext(ArkJsonTreeView.Tree, "tree")

export type JsonTreeViewRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface JsonTreeViewProps {
  /** JSON-serializable object, array, or primitive to inspect. */
  data: unknown
  /** Initial branch expansion depth. @default 2 */
  defaultExpandedDepth?: number
}

function JsonTreeViewBase({ data, defaultExpandedDepth = 2 }: JsonTreeViewProps) {
  return (
    <Root data={data} defaultExpandedDepth={defaultExpandedDepth}>
      <Tree arrow={<ChevronRight size={12} aria-hidden="true" />} />
    </Root>
  )
}

export const JsonTreeView = Object.assign(JsonTreeViewBase, {
  Root,
  Tree,
})
