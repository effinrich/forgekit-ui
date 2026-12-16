import { css, cva } from "styled-system/css"
import { COMPONENT_REGISTRY } from "../../../../shared/catalog/component-registry"
import { hasComponentPreview, renderComponentPreview } from "../../../../shared/catalog/previews"
import type { ComponentCategory } from "../../../../shared/types/design-system"

const showcaseGrid = cva({
  base: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "4"
  },
  variants: {
    category: {
      primitives: {
        md: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
        lg: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }
      },
      forms: {
        md: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
        lg: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }
      },
      overlays: {
        md: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
        lg: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }
      },
      navigation: {
        md: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }
      },
      "data-display": {
        lg: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }
      }
    }
  }
})

const tileStyles = css({
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  p: "4",
  minW: "0"
})

const tileHeaderStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
  mb: "3"
})

const tileTitleStyles = css({
  fontFamily: "display",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong"
})

const tileMetaStyles = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
  flexShrink: 0
})

const previewStageStyles = css({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "flex-start",
  minH: "20",
  w: "full",
  overflowX: "auto"
})

const placeholderStyles = css({
  fontSize: "xs",
  color: "fg.muted",
  fontStyle: "italic"
})

export interface CategoryShowcaseProps {
  category: ComponentCategory
}

export function CategoryShowcase({ category }: CategoryShowcaseProps) {
  const items = COMPONENT_REGISTRY.filter((item) => item.category === category)

  return (
    <div className={showcaseGrid({ category })}>
      {items.map((item) => {
        const titleId = `catalog-showcase-${item.id}-title`
        return (
          <section
            key={item.id}
            className={tileStyles}
            aria-labelledby={titleId}
            data-catalog-component={item.id}
          >
            <div className={tileHeaderStyles}>
              <h3 id={titleId} className={tileTitleStyles}>
                {item.name}
              </h3>
              <span className={tileMetaStyles}>{item.recipeType}</span>
            </div>
            <div className={previewStageStyles}>
              {hasComponentPreview(item.id) ? (
                renderComponentPreview(item.id)
              ) : (
                <p className={placeholderStyles}>Preview coming soon</p>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
