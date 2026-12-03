import type { ReactNode } from "react"
import { TagsInput as ArkTagsInput } from "@ark-ui/react/tags-input"
import { X } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const tagsInputRecipe = sva({
  slots: [
    "root",
    "label",
    "control",
    "item",
    "itemPreview",
    "itemText",
    "itemInput",
    "itemDeleteTrigger",
    "input",
    "clearTrigger",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "1.5",
      minH: "9",
      px: "2",
      py: "1.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.canvas",
      _focusWithin: { borderColor: "accent.default" },
    },
    item: { display: "inline-flex", alignItems: "center" },
    itemPreview: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1",
      px: "2",
      py: "0.5",
      borderRadius: "sm",
      bg: "bg.subtle",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      fontSize: "xs",
      color: "fg.strong",
      "&[data-highlighted]": { borderColor: "accent.default", bg: "accent.subtle" },
      "&[hidden]": { display: "none" },
    },
    itemText: { fontFamily: "mono", fontSize: "2xs" },
    itemInput: {
      fontSize: "xs",
      color: "fg.default",
      bg: "transparent",
      border: "none",
      outline: "none",
      width: "20",
      "&[hidden]": { display: "none" },
    },
    itemDeleteTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      p: "0.5",
      _hover: { color: "danger.fg" },
    },
    input: {
      flex: "1",
      minW: "24",
      fontSize: "xs",
      color: "fg.default",
      bg: "transparent",
      border: "none",
      px: "1",
      _focusVisible: { outline: "none" },
      _placeholder: { color: "fg.subtle" },
    },
    clearTrigger: {
      alignSelf: "flex-start",
      fontSize: "xs",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      _hover: { color: "fg.strong" },
    },
  },
})

const iconXs = css({ w: "3", h: "3" })

const { withProvider, withContext } = createSlotRecipeContext(tagsInputRecipe)

const Root = withProvider(ArkTagsInput.Root, "root")
const Label = withContext(ArkTagsInput.Label, "label")
const Control = withContext(ArkTagsInput.Control, "control")
const Item = withContext(ArkTagsInput.Item, "item")
const ItemPreview = withContext(ArkTagsInput.ItemPreview, "itemPreview")
const ItemText = withContext(ArkTagsInput.ItemText, "itemText")
const ItemInput = withContext(ArkTagsInput.ItemInput, "itemInput")
const ItemDeleteTrigger = withContext(ArkTagsInput.ItemDeleteTrigger, "itemDeleteTrigger")
const Input = withContext(ArkTagsInput.Input, "input")
const ClearTrigger = withContext(ArkTagsInput.ClearTrigger, "clearTrigger")

export type TagsInputRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface TagsInputProps {
  /** Label rendered above the tag list. */
  label?: ReactNode
  /** Controlled array of tag values. */
  value?: string[]
  /** Uncontrolled initial tag values. */
  defaultValue?: string[]
  /** Called whenever tags are added, edited, or removed. */
  onValueChange?: (value: string[]) => void
  /** Input placeholder text. @default "Add tag..." */
  placeholder?: string
  /** Maximum number of tags allowed. */
  max?: number
  /** Allows inline editing of existing tags on double-click. @default true */
  editable?: boolean
  /** Shows a Clear All trigger below the control. */
  clearable?: boolean
  /** Disables user interaction. */
  disabled?: boolean
  /** Marks the control invalid. */
  invalid?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function TagsInputBase({
  label,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Add tag...",
  max,
  editable = true,
  clearable = false,
  disabled,
  invalid,
  name,
  className,
}: TagsInputProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
      max={max}
      editable={editable}
      disabled={disabled}
      invalid={invalid}
      name={name}
      className={className}
    >
      <ArkTagsInput.Context>
        {(api) => (
          <>
            {label ? <Label>{label}</Label> : null}
            <Control>
              {api.value.map((tag, index) => (
                <Item key={`${tag}-${index}`} index={index} value={tag}>
                  <ItemPreview>
                    <ItemText>{tag}</ItemText>
                    <ItemDeleteTrigger aria-label={`Remove ${tag}`}>
                      <X className={iconXs} aria-hidden="true" />
                    </ItemDeleteTrigger>
                  </ItemPreview>
                  <ItemInput />
                </Item>
              ))}
              <Input placeholder={placeholder} />
            </Control>
            {clearable && api.value.length > 0 ? <ClearTrigger>Clear all</ClearTrigger> : null}
          </>
        )}
      </ArkTagsInput.Context>
      <ArkTagsInput.HiddenInput />
    </Root>
  )
}

export const TagsInput = Object.assign(TagsInputBase, {
  Root,
  Label,
  Control,
  Item,
  ItemPreview,
  ItemText,
  ItemInput,
  ItemDeleteTrigger,
  Input,
  ClearTrigger,
  Context: ArkTagsInput.Context,
  HiddenInput: ArkTagsInput.HiddenInput,
})
