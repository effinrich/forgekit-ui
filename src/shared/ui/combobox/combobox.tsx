import { useMemo, useState, type ReactNode } from "react"
import type { CollectionItem } from "@ark-ui/react/collection"
import { Combobox as ArkCombobox, createListCollection } from "@ark-ui/react/combobox"
import { Highlight } from "@ark-ui/react/highlight"
import { Check, ChevronDown, X } from "lucide-react"
import { css, cx, sva } from "styled-system/css"
import { createSlotRecipeContext } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const comboboxRecipe = sva({
  slots: [
    "root",
    "label",
    "control",
    "input",
    "trigger",
    "clearTrigger",
    "positioner",
    "content",
    "itemGroup",
    "itemGroupLabel",
    "empty",
    "item",
    "itemText",
    "itemIndicator",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: { display: "flex", alignItems: "center", gap: "1", position: "relative" },
    input: {
      width: "100%",
      h: "9",
      px: "3",
      fontSize: "sm",
      color: "fg.default",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      _focusVisible: { outline: "none", borderColor: "accent.default" },
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "9",
      px: "2.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.muted",
      cursor: "pointer",
      _hover: { color: "fg.default", borderColor: "border.strong" },
    },
    clearTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "9",
      px: "2",
      fontSize: "xs",
      color: "fg.muted",
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      cursor: "pointer",
      _hover: { color: "fg.strong" },
    },
    positioner: { zIndex: 50 },
    content: {
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      boxShadow: "elevated",
      p: "1",
      minW: "var(--reference-width)",
      maxH: "260px",
      overflowY: "auto",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    itemGroup: {
      py: "1",
      borderBottomWidth: "1px",
      borderBottomStyle: "solid",
      borderBottomColor: "border.default",
      _last: { borderBottomWidth: "0" },
    },
    itemGroupLabel: {
      px: "2.5",
      py: "1",
      fontFamily: "mono",
      fontSize: "2xs",
      fontWeight: "600",
      color: "fg.muted",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    empty: {
      px: "3",
      py: "4",
      fontSize: "xs",
      color: "fg.muted",
      textAlign: "center",
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      px: "2.5",
      py: "1.5",
      borderRadius: "sm",
      fontSize: "xs",
      color: "fg.default",
      cursor: "pointer",
      "&[data-highlighted]": { bg: "bg.subtle", color: "accent.hover" },
    },
    itemText: {
      fontWeight: "500",
      "& mark": {
        bg: "accent.subtle",
        color: "accent.hover",
        borderRadius: "xs",
        px: "0.5",
      },
    },
    itemIndicator: { color: "accent.default" },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withRootProvider, withContext } = createSlotRecipeContext(comboboxRecipe)

function SlotScope({ children }: { children?: ReactNode }) {
  return <>{children}</>
}

const StyleProvider = withRootProvider(SlotScope)

export type ComboboxRootProps<T extends CollectionItem = CollectionItem> = NoInlineStyle<
  ArkCombobox.RootProps<T>
>

function Root<T extends CollectionItem>({ className, ...props }: ComboboxRootProps<T>) {
  const classes = comboboxRecipe()
  return (
    <StyleProvider>
      <ArkCombobox.Root<T> className={cx(classes.root, className)} {...props} />
    </StyleProvider>
  )
}

const Label = withContext(ArkCombobox.Label, "label")
const Control = withContext(ArkCombobox.Control, "control")
const Input = withContext(ArkCombobox.Input, "input")
const Trigger = withContext(ArkCombobox.Trigger, "trigger")
const ClearTrigger = withContext(ArkCombobox.ClearTrigger, "clearTrigger")
const Positioner = withContext(ArkCombobox.Positioner, "positioner")
const Content = withContext(ArkCombobox.Content, "content")
const ItemGroup = withContext(ArkCombobox.ItemGroup, "itemGroup")
const ItemGroupLabel = withContext(ArkCombobox.ItemGroupLabel, "itemGroupLabel")
const Empty = withContext(ArkCombobox.Empty, "empty")
const Item = withContext(ArkCombobox.Item, "item")
const ItemText = withContext(ArkCombobox.ItemText, "itemText")
const ItemIndicator = withContext(ArkCombobox.ItemIndicator, "itemIndicator")

export interface ComboboxOption {
  value: string
  label: string
  disabled?: boolean
}

export interface ComboboxProps {
  /** Filterable option list. */
  options: ComboboxOption[]
  /** Visible label rendered above the input. */
  label?: ReactNode
  /** Input placeholder text. @default "Search options..." */
  placeholder?: string
  /** Empty state message when no items match the query. @default "No matching options." */
  emptyText?: string
  /** Controlled selected value. */
  value?: string
  /** Uncontrolled initial selected value. */
  defaultValue?: string
  /** Called with the selected option value. */
  onValueChange?: (value: string) => void
  /** Shows a clear trigger button. @default true */
  clearable?: boolean
  /** Disables user interaction. */
  disabled?: boolean
  /** Marks the combobox invalid. */
  invalid?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function ComboboxBase({
  options,
  label,
  placeholder = "Search options...",
  emptyText = "No matching options.",
  value,
  defaultValue,
  onValueChange,
  clearable = true,
  disabled,
  invalid,
  name,
  className,
}: ComboboxProps) {
  const [query, setQuery] = useState("")

  const collection = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = q ? options.filter((opt) => opt.label.toLowerCase().includes(q)) : options
    return createListCollection({
      items: filtered,
      itemToString: (item) => item.label,
      itemToValue: (item) => item.value,
      isItemDisabled: (item) => Boolean(item.disabled),
    })
  }, [options, query])

  return (
    <Root
      collection={collection}
      value={value !== undefined ? (value ? [value] : []) : undefined}
      defaultValue={defaultValue ? [defaultValue] : undefined}
      onInputValueChange={(details) => setQuery(details.inputValue)}
      onValueChange={onValueChange ? (details) => onValueChange(details.value[0] ?? "") : undefined}
      disabled={disabled}
      invalid={invalid}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Input placeholder={placeholder} />
        {clearable ? (
          <ClearTrigger aria-label="Clear search">
            <X className={iconSm} aria-hidden="true" />
          </ClearTrigger>
        ) : null}
        <Trigger aria-label="Toggle options">
          <ChevronDown className={iconSm} aria-hidden="true" />
        </Trigger>
      </Control>
      <Positioner>
        <Content>
          {collection.items.length === 0 ? (
            <Empty>{emptyText}</Empty>
          ) : (
            collection.items.map((item) => (
              <Item key={item.value} item={item}>
                <ItemText>
                  <Highlight query={query} text={item.label} ignoreCase />
                </ItemText>
                <ItemIndicator>
                  <Check className={iconSm} aria-hidden="true" />
                </ItemIndicator>
              </Item>
            ))
          )}
        </Content>
      </Positioner>
    </Root>
  )
}

export { createListCollection, Highlight }

export const Combobox = Object.assign(ComboboxBase, {
  Root,
  Label,
  Control,
  Input,
  Trigger,
  ClearTrigger,
  Positioner,
  Content,
  ItemGroup,
  ItemGroupLabel,
  Empty,
  Item,
  ItemText,
  ItemIndicator,
})
