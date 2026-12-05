import type { Meta, StoryObj } from "@storybook/react-vite"
import { Trash2, Upload } from "lucide-react"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { css } from "styled-system/css"
import { FileUpload } from "./file-upload"

const meta: Meta = {
  title: "DesignSystem/Form/FileUpload",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

export const UploadAndRemoveFile: Story = {
  render: () => (
    <div className={css({ maxW: "sm" })}>
      <FileUpload.Root maxFiles={3}>
        <FileUpload.Label>Token Preset JSON</FileUpload.Label>
        <FileUpload.Dropzone>
          <Upload className={css({ h: "4", w: "4", color: "accent.hover" })} aria-hidden="true" />
          <span>Drop design token files here</span>
          <FileUpload.Trigger>Browse Files</FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.ItemGroup>
          <FileUpload.Context>
            {({ acceptedFiles }) =>
              acceptedFiles.map((file) => (
                <FileUpload.Item key={file.name} file={file}>
                  <div>
                    <FileUpload.ItemName />
                    <FileUpload.ItemSizeText />
                  </div>
                  <FileUpload.ItemDeleteTrigger aria-label={`Remove ${file.name}`}>
                    <Trash2 className={css({ h: "3.5", w: "3.5" })} aria-hidden="true" />
                  </FileUpload.ItemDeleteTrigger>
                </FileUpload.Item>
              ))
            }
          </FileUpload.Context>
        </FileUpload.ItemGroup>
        <FileUpload.HiddenInput />
      </FileUpload.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvasElement.querySelector('input[type="file"]')
    await expect(input).not.toBeNull()
    if (!(input instanceof HTMLInputElement)) return
    const file = new File(['{"tokens":{}}'], "obsidian-tokens.json", {
      type: "application/json",
    })
    await userEvent.upload(input, file)
    await waitFor(async () => {
      await expect(canvas.getByText("obsidian-tokens.json")).toBeInTheDocument()
    })
  },
}
