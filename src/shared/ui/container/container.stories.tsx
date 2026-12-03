import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { css } from "styled-system/css"
import { Container } from "./container"

const frameStyles = css({
  w: "full",
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "dashed",
  borderColor: "border.strong",
  bg: "bg.panel",
  p: "4",
  color: "fg.default",
  fontSize: "sm",
})

const stackStyles = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  w: "full",
})

const labelStyles = css({
  fontFamily: "mono",
  fontSize: "xs",
  color: "fg.muted",
})

const meta: Meta<typeof Container> = {
  title: "DesignSystem/Primitives/Container",
  component: Container,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl", "2xl", "full"],
    },
    padding: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
    },
    centerContent: {
      control: "boolean",
    },
  },
  args: {
    size: "xl",
    padding: "md",
    centerContent: false,
  },
}

export default meta
type Story = StoryObj<typeof Container>

export const Default: Story = {
  render: (args) => (
    <Container data-testid="forgekit-container" {...args}>
      <div className={frameStyles}>
        Standard 1200px (75rem) centered page container with responsive top, bottom, left, and right
        padding.
      </div>
    </Container>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const el = canvas.getByTestId("forgekit-container")
    const styles = window.getComputedStyle(el)

    await expect(el.getAttribute("style")).toBeNull()
    await expect(styles.maxWidth).toBe("1200px")
    await expect(parseFloat(styles.paddingTop)).toBeGreaterThan(0)
    await expect(parseFloat(styles.paddingBottom)).toBeGreaterThan(0)
    await expect(parseFloat(styles.paddingLeft)).toBeGreaterThan(0)
    await expect(parseFloat(styles.paddingRight)).toBeGreaterThan(0)
  },
}

export const SizeScale: Story = {
  render: () => (
    <div className={stackStyles}>
      {(["sm", "md", "lg", "xl", "2xl", "full"] as const).map((size) => (
        <Container key={size} size={size} padding="sm">
          <div className={frameStyles}>
            <span className={labelStyles}>size=&quot;{size}&quot;</span>
          </div>
        </Container>
      ))}
    </div>
  ),
}

export const PaddingScale: Story = {
  render: () => (
    <div className={stackStyles}>
      {(["none", "sm", "md", "lg"] as const).map((padding) => (
        <Container key={padding} size="lg" padding={padding}>
          <div className={frameStyles}>
            <span className={labelStyles}>padding=&quot;{padding}&quot;</span>
          </div>
        </Container>
      ))}
    </div>
  ),
}

export const CenteredAsSection: Story = {
  render: () => (
    <Container asChild size="md" padding="lg" centerContent>
      <section data-testid="centered-section">
        <div className={frameStyles}>Rendered via asChild as a centered semantic section.</div>
      </section>
    </Container>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const section = canvas.getByTestId("centered-section")
    await expect(section.tagName).toBe("SECTION")
    await expect(section).toHaveAttribute("data-center-content", "")
    await expect(section.getAttribute("style")).toBeNull()
  },
}
