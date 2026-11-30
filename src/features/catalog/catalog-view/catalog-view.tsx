import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { css } from "styled-system/css";
import type { ComponentCategory } from "../../../shared/types/design-system";
import { CATALOG_CATEGORIES, COMPONENT_REGISTRY } from "../../../shared/catalog/component-registry";
import { Badge, Button, Code, Heading, Input, Text } from "../../../shared/ui";
import { DataDisplayShowcase } from "./partials/data-display-showcase";
import { FormControlsShowcase } from "./partials/form-controls-showcase";
import { NavigationShowcase } from "./partials/navigation-showcase";
import { OverlaysShowcase } from "./partials/overlays-showcase";
import { PrimitivesShowcase } from "./partials/primitives-showcase";

const rootStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "6",
});

const heroHeaderStyles = css({
  display: "flex",
  flexDirection: { base: "column", md: "row" },
  alignItems: { base: "flex-start", md: "flex-end" },
  justifyContent: "space-between",
  gap: "4",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  pb: "5",
});

const metaRowStyles = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "3",
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.muted",
  fontVariantNumeric: "tabular-nums",
});

const toolbarStyles = css({
  display: "flex",
  flexDirection: { base: "column", lg: "row" },
  alignItems: { base: "stretch", lg: "center" },
  justifyContent: "space-between",
  gap: "3",
  borderBottomWidth: "1px",
  borderBottomStyle: "solid",
  borderBottomColor: "border.default",
  pb: "3",
});

const tabListStyles = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "2",
});

const tabButtonBase = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  whiteSpace: "nowrap",
  flexShrink: 0,
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  px: "3",
  py: "1.5",
  fontSize: "xs",
  fontWeight: "500",
  cursor: "pointer",
  transition: "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
  _focusVisible: {
    outline: "2px solid",
    outlineColor: "accent.default",
    outlineOffset: "2px",
  },
});

const tabButtonActive = css({
  borderColor: "accent.default",
  bg: "bg.subtle",
  color: "accent.hover",
});

const tabButtonIdle = css({
  borderColor: "border.default",
  bg: "bg.panel",
  color: "fg.muted",
  _hover: {
    borderColor: "border.strong",
    color: "fg.default",
  },
});

const searchBoxStyles = css({
  position: "relative",
  display: "flex",
  alignItems: "center",
  w: { base: "full", lg: "xs" },
});

const searchIconStyles = css({
  position: "absolute",
  left: "2.5",
  h: "3.5",
  w: "3.5",
  color: "fg.muted",
  pointerEvents: "none",
});

const searchInputStyles = css({
  pl: "8",
  pr: "8",
});

const clearButtonStyles = css({
  position: "absolute",
  right: "1.5",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  h: "6",
  w: "6",
  borderRadius: "sm",
  color: "fg.muted",
  cursor: "pointer",
  _hover: { color: "fg.strong", bg: "bg.subtle" },
});

const searchGridStyles = css({
  display: "grid",
  gridTemplateColumns: {
    base: "1fr",
    md: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))",
  },
  gap: "4",
});

const resultCardStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "2.5",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  p: "4",
});

const emptyStateStyles = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "3",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  py: "12",
  px: "6",
  textAlign: "center",
});

const countTextStyles = css({
  fontFamily: "mono",
  fontSize: "2xs",
  fontVariantNumeric: "tabular-nums",
  opacity: "0.8",
});

const codePreviewStyles = css({
  display: "block",
  whiteSpace: "pre-wrap",
  overflowX: "auto",
  p: "2.5",
  borderRadius: "sm",
  bg: "bg.canvas",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.default",
  lineHeight: "1.5",
});

const betweenStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2",
});

interface CatalogViewProps {
  initialCategory?: ComponentCategory;
  onSelectComponent?: (componentId: string) => void;
}

export function CatalogView({
  initialCategory = "primitives",
  onSelectComponent,
}: CatalogViewProps) {
  const [activeCategory, setActiveCategory] = useState<ComponentCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const activeTab =
    CATALOG_CATEGORIES.find((tab) => tab.id === activeCategory) ?? CATALOG_CATEGORIES[0];

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return COMPONENT_REGISTRY.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmedQuery) ||
        item.engine.toLowerCase().includes(trimmedQuery) ||
        item.recipeType.toLowerCase().includes(trimmedQuery) ||
        item.summary.toLowerCase().includes(trimmedQuery),
    );
  }, [trimmedQuery]);

  return (
    <div className={rootStyles}>
      <header className={heroHeaderStyles}>
        <div>
          <Heading size="xl">Component Library</Heading>
          <Text size="sm" tone="muted">
            84 Ark UI v5 and Panda CSS v2 components statically extracted with zero inline style
            attributes.
          </Text>
        </div>
        <div className={metaRowStyles}>
          <span>84 components</span>
          <span aria-hidden="true">·</span>
          <span>5 categories</span>
          <span aria-hidden="true">·</span>
          <span>0 inline styles</span>
        </div>
      </header>

      <div className={toolbarStyles}>
        <div role="tablist" aria-label="Component library categories" className={tabListStyles}>
          {CATALOG_CATEGORIES.map((tab) => {
            const selected = tab.id === activeCategory && !trimmedQuery;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory(tab.id);
                }}
                className={`${tabButtonBase} ${selected ? tabButtonActive : tabButtonIdle}`}
              >
                <span>{tab.label}</span>
                <span className={countTextStyles}>{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div className={searchBoxStyles}>
          <Search className={searchIconStyles} aria-hidden="true" />
          <Input
            size="sm"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filter 84 components..."
            aria-label="Filter components"
            className={searchInputStyles}
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear component filter"
              onClick={() => setSearchQuery("")}
              className={clearButtonStyles}
            >
              <X className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {trimmedQuery ? (
        searchResults.length > 0 ? (
          <div className={searchGridStyles}>
            {searchResults.map((item) => (
              <article key={item.id} className={resultCardStyles}>
                <div className={betweenStyles}>
                  <Heading size="sm">{item.name}</Heading>
                  <Badge tone="neutral">{item.recipeType}</Badge>
                </div>
                <Text size="xs" tone="muted">
                  {item.summary}
                </Text>
                <div className={betweenStyles}>
                  <Code>{item.engine}</Code>
                  <div className={css({ display: "flex", alignItems: "center", gap: "1.5" })}>
                    {onSelectComponent && (
                      <Button variant="solid" size="sm" onClick={() => onSelectComponent(item.id)}>
                        Docs
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setActiveCategory(item.category);
                        setSearchQuery("");
                      }}
                    >
                      Open in {CATALOG_CATEGORIES.find((c) => c.id === item.category)?.label}
                    </Button>
                  </div>
                </div>
                <pre className={codePreviewStyles}>{item.usage}</pre>
              </article>
            ))}
          </div>
        ) : (
          <div className={emptyStateStyles}>
            <Heading size="md">No matching components</Heading>
            <Text size="sm" tone="muted">
              No component matched &ldquo;{searchQuery}&rdquo;. Try searching for Card, Table,
              Dialog, or Combobox.
            </Text>
            <Button variant="outline" size="sm" onClick={() => setSearchQuery("")}>
              Clear Filter
            </Button>
          </div>
        )
      ) : (
        <>
          <Text size="xs" tone="muted">
            {activeTab.summary}
          </Text>
          <div role="tabpanel" aria-label={activeTab.label}>
            {activeCategory === "primitives" && <PrimitivesShowcase />}
            {activeCategory === "forms" && <FormControlsShowcase />}
            {activeCategory === "overlays" && <OverlaysShowcase />}
            {activeCategory === "navigation" && <NavigationShowcase />}
            {activeCategory === "data-display" && <DataDisplayShowcase />}
          </div>
        </>
      )}
    </div>
  );
}
