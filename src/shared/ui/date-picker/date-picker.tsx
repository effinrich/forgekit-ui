import type { ReactNode } from "react"
import { DatePicker as ArkDatePicker } from "@ark-ui/react/date-picker"
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const datePickerRecipe = sva({
  slots: [
    "root",
    "label",
    "control",
    "input",
    "trigger",
    "positioner",
    "content",
    "viewControl",
    "prevTrigger",
    "nextTrigger",
    "viewTrigger",
    "table",
    "tableHeader",
    "tableCell",
    "tableCellTrigger",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    control: { display: "flex", alignItems: "center", gap: "1.5" },
    input: {
      flex: "1",
      h: "9",
      px: "3",
      fontFamily: "mono",
      fontSize: "xs",
      color: "fg.default",
      bg: "bg.canvas",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      h: "9",
      px: "3",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
    },
    positioner: { zIndex: 50 },
    content: {
      bg: "bg.panel",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      borderRadius: "md",
      p: "3",
      '&[hidden], &[data-state="closed"]': { display: "none" },
    },
    viewControl: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      mb: "2",
    },
    prevTrigger: { px: "2", py: "1", color: "fg.muted", cursor: "pointer" },
    nextTrigger: { px: "2", py: "1", color: "fg.muted", cursor: "pointer" },
    viewTrigger: { fontSize: "xs", fontWeight: "600", color: "fg.strong", cursor: "pointer" },
    table: { borderCollapse: "collapse", width: "100%" },
    tableHeader: { fontSize: "2xs", color: "fg.muted", p: "1", textAlign: "center" },
    tableCell: { p: "0.5", textAlign: "center" },
    tableCellTrigger: {
      w: "7",
      h: "7",
      borderRadius: "sm",
      fontSize: "xs",
      fontFamily: "mono",
      color: "fg.default",
      cursor: "pointer",
      _hover: { bg: "bg.subtle" },
      "&[data-selected]": { bg: "accent.default", color: "accent.fg", fontWeight: "600" },
      "&[data-today]": { borderWidth: "1px", borderStyle: "solid", borderColor: "accent.default" },
    },
  },
})

const iconSm = css({ w: "3.5", h: "3.5" })

const { withProvider, withContext } = createSlotRecipeContext(datePickerRecipe)

const Root = withProvider(ArkDatePicker.Root, "root")
const Label = withContext(ArkDatePicker.Label, "label")
const Control = withContext(ArkDatePicker.Control, "control")
const Input = withContext(ArkDatePicker.Input, "input")
const Trigger = withContext(ArkDatePicker.Trigger, "trigger")
const Positioner = withContext(ArkDatePicker.Positioner, "positioner")
const Content = withContext(ArkDatePicker.Content, "content")
const ViewControl = withContext(ArkDatePicker.ViewControl, "viewControl")
const PrevTrigger = withContext(ArkDatePicker.PrevTrigger, "prevTrigger")
const NextTrigger = withContext(ArkDatePicker.NextTrigger, "nextTrigger")
const ViewTrigger = withContext(ArkDatePicker.ViewTrigger, "viewTrigger")
const Table = withContext(ArkDatePicker.Table, "table")
const TableHeader = withContext(ArkDatePicker.TableHeader, "tableHeader")
const TableCell = withContext(ArkDatePicker.TableCell, "tableCell")
const TableCellTrigger = withContext(ArkDatePicker.TableCellTrigger, "tableCellTrigger")

export type DatePickerRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface DatePickerProps {
  /** Label rendered above the date input. */
  label?: ReactNode
  /** Placeholder shown inside the date text input. @default "YYYY-MM-DD" */
  placeholder?: string
  /** Controlled Ark date values. */
  value?: ArkDatePicker.RootProps["value"]
  /** Uncontrolled initial Ark date values. */
  defaultValue?: ArkDatePicker.RootProps["defaultValue"]
  /** Called with formatted ISO date strings when selection changes. */
  onValueChange?: (valueAsString: string[]) => void
  /** Selection mode (`single`, `multiple`, or `range`). @default "single" */
  selectionMode?: "single" | "multiple" | "range"
  /** Disables user input and calendar popup. */
  disabled?: boolean
  /** Prevents editing while remaining focusable. */
  readOnly?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function DatePickerBase({
  label,
  placeholder = "YYYY-MM-DD",
  value,
  defaultValue,
  onValueChange,
  selectionMode = "single",
  disabled,
  readOnly,
  name,
  className,
}: DatePickerProps) {
  return (
    <Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (details) => onValueChange(details.valueAsString) : undefined}
      selectionMode={selectionMode}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Control>
        <Input placeholder={placeholder} />
        <Trigger aria-label="Open calendar">
          <Calendar className={iconSm} aria-hidden="true" />
        </Trigger>
      </Control>
      <Positioner>
        <Content>
          <ArkDatePicker.View view="day">
            <ArkDatePicker.Context>
              {(api) => (
                <>
                  <ViewControl>
                    <PrevTrigger aria-label="Previous month">
                      <ChevronLeft className={iconSm} aria-hidden="true" />
                    </PrevTrigger>
                    <ViewTrigger>
                      <ArkDatePicker.RangeText />
                    </ViewTrigger>
                    <NextTrigger aria-label="Next month">
                      <ChevronRight className={iconSm} aria-hidden="true" />
                    </NextTrigger>
                  </ViewControl>
                  <Table>
                    <ArkDatePicker.TableHead>
                      <ArkDatePicker.TableRow>
                        {api.weekDays.map((weekDay, idx) => (
                          <TableHeader key={idx}>{weekDay.short}</TableHeader>
                        ))}
                      </ArkDatePicker.TableRow>
                    </ArkDatePicker.TableHead>
                    <ArkDatePicker.TableBody>
                      {api.weeks.map((week, wIdx) => (
                        <ArkDatePicker.TableRow key={wIdx}>
                          {week.map((day, dIdx) => (
                            <TableCell key={dIdx} value={day}>
                              <TableCellTrigger>{day.day}</TableCellTrigger>
                            </TableCell>
                          ))}
                        </ArkDatePicker.TableRow>
                      ))}
                    </ArkDatePicker.TableBody>
                  </Table>
                </>
              )}
            </ArkDatePicker.Context>
          </ArkDatePicker.View>
        </Content>
      </Positioner>
    </Root>
  )
}

export const DatePicker = Object.assign(DatePickerBase, {
  Root,
  Label,
  Control,
  Input,
  Trigger,
  Positioner,
  Content,
  View: ArkDatePicker.View,
  Context: ArkDatePicker.Context,
  ViewControl,
  PrevTrigger,
  NextTrigger,
  ViewTrigger,
  RangeText: ArkDatePicker.RangeText,
  Table,
  TableHead: ArkDatePicker.TableHead,
  TableRow: ArkDatePicker.TableRow,
  TableHeader,
  TableBody: ArkDatePicker.TableBody,
  TableCell,
  TableCellTrigger,
})
