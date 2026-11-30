import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { BlocksView } from './blocks-view';

const meta: Meta<typeof BlocksView> = {
  title: 'Features/BlocksView',
  component: BlocksView,
  args: {
    onNavigate: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof BlocksView>;

export const FilterInteractAndInspectSource: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', { name: /Page Blocks & Sections/i })
    ).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: 'DashboardShell' })).toBeInTheDocument();

    const dashboardCard = canvas
      .getByRole('heading', { name: 'DashboardShell' })
      .closest('article');
    expect(dashboardCard).not.toBeNull();
    if (!dashboardCard) return;

    await userEvent.click(within(dashboardCard).getByRole('button', { name: 'Tablet' }));
    await waitFor(() => {
      const tabletFrame = dashboardCard.querySelector('[data-viewport="tablet"]');
      expect(tabletFrame).not.toBeNull();
      expect(Math.round(tabletFrame!.getBoundingClientRect().width)).toBeLessThanOrEqual(610);
      expect(
        within(dashboardCard).getByRole('button', { name: 'Open shell navigation' })
      ).toBeVisible();
    });

    await userEvent.click(within(dashboardCard).getByRole('button', { name: 'Mobile' }));
    await waitFor(() => {
      const mobileFrame = dashboardCard.querySelector('[data-viewport="mobile"]');
      expect(mobileFrame).not.toBeNull();
      expect(Math.round(mobileFrame!.getBoundingClientRect().width)).toBeLessThanOrEqual(380);
      expect(
        within(dashboardCard).getByRole('button', { name: 'Open shell navigation' })
      ).toBeVisible();
    });

    const masterDetailCard = canvas
      .getByRole('heading', { name: 'MasterDetailWorkspace' })
      .closest('article');
    expect(masterDetailCard).not.toBeNull();
    if (!masterDetailCard) return;

    await userEvent.click(within(masterDetailCard).getByRole('button', { name: 'Mobile' }));
    await waitFor(() => {
      const splitterRoot = masterDetailCard.querySelector(
        '[data-scope="splitter"][data-part="root"]'
      );
      expect(splitterRoot).not.toBeNull();
      expect(getComputedStyle(splitterRoot!).flexDirection).toBe('column');
    });

    const categoryTabs = canvas.getByRole('tablist', { name: /Block categories/i });

    await userEvent.click(within(categoryTabs).getByRole('tab', { name: /SaaS & Data/i }));
    await expect(canvas.getByRole('heading', { name: 'PricingSection' })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: 'DataTableInspector' })).toBeInTheDocument();

    const pricingCard = canvas.getByRole('heading', { name: 'PricingSection' }).closest('article');
    expect(pricingCard).not.toBeNull();
    if (!pricingCard) return;

    await userEvent.click(within(pricingCard).getByRole('button', { name: 'Mobile' }));
    await expect(pricingCard.querySelector('[data-viewport="mobile"]')).not.toBeNull();

    await userEvent.click(within(pricingCard).getByRole('button', { name: 'Select Team Sync' }));
    await expect(within(pricingCard).getByText(/Team Sync \(\$24\/mo/i)).toBeInTheDocument();

    await userEvent.click(within(pricingCard).getByRole('tab', { name: 'Source Code' }));
    await waitFor(() => {
      expect(within(pricingCard).getByText(/export function PricingSection/i)).toBeInTheDocument();
    });

    await userEvent.click(within(categoryTabs).getByRole('tab', { name: /Flows & Settings/i }));
    const wizardCard = canvas.getByRole('heading', { name: 'OnboardingWizard' }).closest('article');
    expect(wizardCard).not.toBeNull();
    if (!wizardCard) return;

    await userEvent.click(within(wizardCard).getByRole('button', { name: 'Continue' }));
    await expect(within(wizardCard).getByPlaceholderText('teammate@company.com')).toBeVisible();
  },
};
