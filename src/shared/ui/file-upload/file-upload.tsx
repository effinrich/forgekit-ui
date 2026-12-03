import type { ReactNode } from "react"
import { FileUpload as ArkFileUpload } from "@ark-ui/react/file-upload"
import { Trash2, Upload } from "lucide-react"
import { css, sva } from "styled-system/css"
import { createSlotRecipeContext, type ComponentProps } from "styled-system/jsx"
import type { NoInlineStyle } from "../no-inline-style"

export const fileUploadRecipe = sva({
  slots: [
    "root",
    "label",
    "dropzone",
    "trigger",
    "itemGroup",
    "item",
    "itemName",
    "itemSizeText",
    "itemDeleteTrigger",
    "clearTrigger",
  ],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "2.5", width: "100%" },
    label: { fontSize: "xs", fontWeight: "600", color: "fg.default" },
    dropzone: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "2",
      p: "5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "dashed",
      borderColor: "border.strong",
      bg: "bg.canvas",
      color: "fg.muted",
      fontSize: "xs",
      textAlign: "center",
      cursor: "pointer",
      transition: "border-color 140ms ease, background-color 140ms ease",
      "&[data-dragging]": { borderColor: "accent.default", bg: "accent.subtle" },
    },
    trigger: {
      display: "inline-flex",
      alignItems: "center",
      gap: "1.5",
      px: "3",
      py: "1.5",
      borderRadius: "md",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
      color: "fg.strong",
      fontSize: "xs",
      fontWeight: "600",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", borderColor: "border.strong" },
    },
    itemGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5",
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "3",
      px: "3",
      py: "2",
      borderRadius: "sm",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "border.default",
      bg: "bg.panel",
    },
    itemName: {
      fontSize: "xs",
      fontWeight: "500",
      color: "fg.strong",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    itemSizeText: {
      fontFamily: "mono",
      fontSize: "2xs",
      color: "fg.muted",
      fontVariantNumeric: "tabular-nums",
    },
    itemDeleteTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      p: "1",
      borderRadius: "xs",
      color: "fg.muted",
      bg: "transparent",
      border: "none",
      cursor: "pointer",
      _hover: { bg: "bg.subtle", color: "danger.fg" },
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

const iconSm = css({ w: "3.5", h: "3.5" })
const iconMd = css({ w: "4", h: "4", color: "fg.muted" })
const itemMeta = css({ display: "flex", flexDirection: "column", gap: "0.5", minW: "0", flex: "1" })

const { withProvider, withContext } = createSlotRecipeContext(fileUploadRecipe)

const Root = withProvider(ArkFileUpload.Root, "root")
const Label = withContext(ArkFileUpload.Label, "label")
const Dropzone = withContext(ArkFileUpload.Dropzone, "dropzone")
const Trigger = withContext(ArkFileUpload.Trigger, "trigger")
const ItemGroup = withContext(ArkFileUpload.ItemGroup, "itemGroup")
const Item = withContext(ArkFileUpload.Item, "item")
const ItemName = withContext(ArkFileUpload.ItemName, "itemName")
const ItemSizeText = withContext(ArkFileUpload.ItemSizeText, "itemSizeText")
const ItemDeleteTrigger = withContext(ArkFileUpload.ItemDeleteTrigger, "itemDeleteTrigger")
const ClearTrigger = withContext(ArkFileUpload.ClearTrigger, "clearTrigger")

export type FileUploadRootProps = NoInlineStyle<ComponentProps<typeof Root>>

export interface FileUploadProps {
  /** Label rendered above the dropzone. */
  label?: ReactNode
  /** Helper copy displayed inside the dropzone. @default "Drag files here or click to browse" */
  description?: ReactNode
  /** Label for the file picker button. @default "Browse files" */
  triggerLabel?: string
  /** Accepted MIME types or extensions (e.g. `"image/*,.pdf"`). */
  accept?: string | Record<string, string[]>
  /** Maximum number of files accepted. @default 5 */
  maxFiles?: number
  /** Maximum file size in bytes. */
  maxFileSize?: number
  /** Called with accepted files whenever selection changes. */
  onFilesChange?: (acceptedFiles: File[]) => void
  /** Disables dropping and file selection. */
  disabled?: boolean
  /** Form field name. */
  name?: string
  /** Additional Panda CSS class name. */
  className?: string
}

function FileUploadBase({
  label,
  description = "Drag files here or click to browse",
  triggerLabel = "Browse files",
  accept,
  maxFiles = 5,
  maxFileSize,
  onFilesChange,
  disabled,
  name,
  className,
}: FileUploadProps) {
  return (
    <Root
      accept={accept}
      maxFiles={maxFiles}
      maxFileSize={maxFileSize}
      onFileChange={onFilesChange ? (details) => onFilesChange(details.acceptedFiles) : undefined}
      disabled={disabled}
      name={name}
      className={className}
    >
      {label ? <Label>{label}</Label> : null}
      <Dropzone>
        <Upload className={iconMd} aria-hidden="true" />
        <span>{description}</span>
        <Trigger>{triggerLabel}</Trigger>
      </Dropzone>
      <ArkFileUpload.Context>
        {({ acceptedFiles }) =>
          acceptedFiles.length > 0 ? (
            <>
              <ItemGroup>
                {acceptedFiles.map((file) => (
                  <Item key={file.name} file={file}>
                    <div className={itemMeta}>
                      <ItemName />
                      <ItemSizeText />
                    </div>
                    <ItemDeleteTrigger aria-label={`Remove ${file.name}`}>
                      <Trash2 className={iconSm} aria-hidden="true" />
                    </ItemDeleteTrigger>
                  </Item>
                ))}
              </ItemGroup>
              <ClearTrigger>Clear files</ClearTrigger>
            </>
          ) : null
        }
      </ArkFileUpload.Context>
      <ArkFileUpload.HiddenInput />
    </Root>
  )
}

export const FileUpload = Object.assign(FileUploadBase, {
  Root,
  Label,
  Dropzone,
  Trigger,
  ItemGroup,
  Item,
  ItemName,
  ItemSizeText,
  ItemDeleteTrigger,
  ClearTrigger,
  Context: ArkFileUpload.Context,
  HiddenInput: ArkFileUpload.HiddenInput,
})
