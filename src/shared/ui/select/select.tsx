import { useMemo, type ReactNode } from "react"
import type { CollectionItem } from "@ark-ui/react/collection"
import { Select as ArkSelect, createListCollection } from "@ark-ui/react/select"
import { Check, ChevronDown, X } from "lucide-react"
import { css, cx, sva } from "styled-system/css"
import { createSlotRecipeContext } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const selectRecipe = sva({
  slots: [
    "root",
    "label",
    "control",
    "trigger",
    "valueText",
    "clearTrigger",
    "indicator",
    "positioner",
    "content",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "itemText",
    "itemIndicator",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: { position: "relative", display: "flex", alignItems: "center", gap: "1.5" },
    trigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flex: "1",
      width: "100%",
      color: "fg.default",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      cursor: "pointer",
      transition: "border-color 140ms ease",
      _hover: { borderColor: "border.strong" },
      _focusVisible: { outline: "2px solid", outlineColor: "accent.default", outlineOffset: "2px" },
    },
    valueText: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    clearTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      px: "2",
      h: "8",
      fontSize: "xs",
      color: "fg.muted",
      bg: "transparent",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      cursor: "pointer",
      _hover: { color: "fg.strong", borderColor: "border.strong" },
    },
    indicator: { color: "fg.muted", display: "inline-flex", alignItems: "center" },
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
      maxH: "var(--available-height)",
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
      "&[data-disabled]": { opacity: "0.45", cursor: "not-allowed" },
    },
    itemText: { fontWeight: "500" },
    itemIndicator: { color: "accent.default" },
  },
  variants: {
    size: {
      sm: { trigger: { h: "8", px: "2.5", fontSize: "xs" } },
      md: { trigger: { h: "9", px: "3", fontSize: "sm" } },
      lg: { trigger: { h: "10", px: "3.5", fontSize: "sm" } },
    },
  },
  defaultVariants: {
    size: "md",
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withRootProvider, withContext } = createSlotRecipeContext(selectRecipe)

function SlotScope({ children }: { children?: ReactNode }) {
  return <>{children}</>
}

const StyleProvider = withRootProvider(SlotScope)

export type SelectRootProps<T extends CollectionItem = CollectionItem> = NoInlineStyle<
  ArkSelect.RootProps<T>
> & {
  size?: "sm" | "md" | "lg"
}

function Root<T extends CollectionItem>({ className, size, ...props }: SelectRootProps<T>) {
  const classes = selectRecipe({ size })
  return (
    <StyleProvider size={size}>
      <ArkSelect.Root<T> className={cx(classes.root, className)} {...props} />
    </StyleProvider>
  )
}

const Label = withContext(ArkSelect.Label, "label")
const Control = withContext(ArkSelect.Control, "control")
const Trigger = withContext(ArkSelect.Trigger, "trigger")
const ValueText = withContext(ArkSelect.ValueText, "valueText")
const ClearTrigger = withContext(ArkSelect.ClearTrigger, "clearTrigger")
const Indicator = withContext(ArkSelect.Indicator, "indicator")
const Positioner = withContext(ArkSelect.Positioner, "positioner")
const Content = withContext(ArkSelect.Content, "content")
const ItemGroup = withContext(ArkSelect.ItemGroup, "itemGroup")
const ItemGroupLabel = withContext(ArkSelect.ItemGroupLabel, "itemGroupLabel")
const Item = withContext(ArkSelect.Item, "item")
const ItemText = withContext(ArkSelect.ItemText, "itemText")
const ItemIndicator = withContext(ArkSelect.ItemIndicator, "itemIndicator")

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  /** Selectable option list. */
  options: SelectOption[]
  /** Visible label rendered above the trigger. */
  label?: ReactNode
  /** Placeholder text when no value is selected. @default "Select an option..." */
  placeholder?: string
  /** Trigger height and padding scale. @default "md" */
  size?: "sm" | "md" | "lg"
  /** Controlled selected value (single-select mode). */
  value?: string
  /** Uncontrolled initial selected value. */
  defaultValue?: string
  /** Called with the newly selected value string. */
  onValueChange?: (value: string) => void
  /** Shows a clear button beside the trigger. */
  clearable?: boolean
  /** Disables user interaction. */
  disabled?: boolean
  /** Marks the select invalid. */
  invalid?: boolean
  /** Marks the select required for form validation. */
  required?: boolean
  /** Form field name for the hidden native select. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function SelectBase({
  options,
  label,
  placeholder = "Select an option...",
  size = "md",
  value,
  defaultValue,
  onValueChange,
  clearable = false,
  disabled,
  invalid,
  required,
  name,
  className,
}: SelectProps) {
  const collection = useMemo(
    () =>
      createListCollection({
        items: options,
        itemToString: (item) => item.label,
        itemToValue: (item) => item.value,
        isItemDisabled: (item) => Boolean(item.disabled),
      }),
    [options],
  )

  return (
    <Root
      collection={collection}
      size={size}
      value={value !== undefined ? (value ? [value] : []) : undefined}
      defaultValue={defaultValue ? [defaultValue] : undefined}
      onValueChange={onValueChange ? (details) => onValueChange(details.value[0] ?? "") : undefined}
      disabled={disabled}
      invalid={invalid}
      required={required}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Trigger>
          <ValueText placeholder={placeholder} />
          <Indicator>
            <ChevronDown className={iconSm} aria-hidden="true" />
          </Indicator>
        </Trigger>
        {clearable ? (
          <ClearTrigger aria-label="Clear selection">
            <X className={iconSm} aria-hidden="true" />
          </ClearTrigger>
        ) : null}
      </Control>
      <Positioner>
        <Content>
          {collection.items.map((item) => (
            <Item key={item.value} item={item}>
              <ItemText>{item.label}</ItemText>
              <ItemIndicator>
                <Check className={iconSm} aria-hidden="true" />
              </ItemIndicator>
            </Item>
          ))}
        </Content>
      </Positioner>
      <ArkSelect.HiddenSelect />
    </Root>
  )
}

export { createListCollection }

export const Select = Object.assign(SelectBase, {
  Root,
  Label,
  Control,
  Trigger,
  ValueText,
  ClearTrigger,
  Indicator,
  Positioner,
  Content,
  ItemGroup,
  ItemGroupLabel,
  Item,
  ItemText,
  ItemIndicator,
  HiddenSelect: ArkSelect.HiddenSelect,
})
