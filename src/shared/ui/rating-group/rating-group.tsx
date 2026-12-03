import type { ReactNode } from "react"
import { RatingGroup as ArkRatingGroup } from "@ark-ui/react/rating-group"
import { Star } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const ratingGroupRecipe = sva({
  slots: ["root", "label", "control", "item"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
    },
    label: {
      fontSize: "xs",
      fontWeight: "600",
      color: "fg.default",
    },
    control: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1",
    },
    item: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "fg.subtle",
      cursor: "pointer",
      borderRadius: "xs",
      transitionProperty: "color, transform",
      transitionDuration: "120ms",
      "&[data-highlighted]": {
        color: "status.amber.fg",
      },
      _hover: {
        transform: "scale(1.1)",
      },
      _focusVisible: {
        outline: "2px solid",
        outlineColor: "accent.default",
        outlineOffset: "2px",
      },
    },
  },
})

const starFilled = css({ w: "4", h: "4", fill: "currentColor" })
const starEmpty = css({ w: "4", h: "4" })

const { withProvider, withContext } = createSlotRecipeContext(ratingGroupRecipe)

const Root = withProvider(ArkRatingGroup.Root, "root")
const Label = withContext(ArkRatingGroup.Label, "label")
const Control = withContext(ArkRatingGroup.Control, "control")
const Item = withContext(ArkRatingGroup.Item, "item")

export type RatingGroupRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface RatingGroupProps {
  /** Label rendered above the star rating row. */
  label?: ReactNode
  /** Total number of rating stars. @default 5 */
  count?: number
  /** Controlled numeric rating value. */
  value?: number
  /** Uncontrolled initial rating value. @default 0 */
  defaultValue?: number
  /** Called when the rating value changes. */
  onValueChange?: (value: number) => void
  /** Enables half-star increments. */
  allowHalf?: boolean
  /** Disables user interaction. */
  disabled?: boolean
  /** Displays the rating without allowing edits. */
  readOnly?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function RatingGroupBase({
  label,
  count = 5,
  value,
  defaultValue = 0,
  onValueChange,
  allowHalf,
  disabled,
  readOnly,
  name,
  className,
}: RatingGroupProps) {
  return (
    <Root
      count={count}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={onValueChange ? (details) => onValueChange(details.value) : undefined}
      allowHalf={allowHalf}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <ArkRatingGroup.Context>
          {({ items }) =>
            items.map((item) => (
              <Item key={item} index={item}>
                <ArkRatingGroup.ItemContext>
                  {({ highlighted }) => (
                    <Star className={highlighted ? starFilled : starEmpty} aria-hidden="true" />
                  )}
                </ArkRatingGroup.ItemContext>
              </Item>
            ))
          }
        </ArkRatingGroup.Context>
        <ArkRatingGroup.HiddenInput />
      </Control>
    </Root>
  )
}

export const RatingGroup = Object.assign(RatingGroupBase, {
  Root,
  Label,
  Control,
  Item,
  Context: ArkRatingGroup.Context,
  ItemContext: ArkRatingGroup.ItemContext,
  HiddenInput: ArkRatingGroup.HiddenInput,
})
