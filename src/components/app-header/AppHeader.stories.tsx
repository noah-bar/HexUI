import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bell, Search, Settings, UserRound } from 'lucide-react';
import { Button } from '../button/Button';
import { AppHeader, AppHeaderActions, AppHeaderBrand } from './AppHeader';

const meta = {
  title: 'Components/AppHeader',
  component: AppHeader,
  tags: ['autodocs'],
  parameters: { stage: 'bare' },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The Hex-Tech mark: a flat-topped hexagon in Flame. */
function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23 12 17.5 21.53H6.5L1 12 6.5 2.47H17.5Z" className="hx:fill-accent" />
    </svg>
  );
}

export const Default: Story = {
  render: () => (
    <AppHeader>
      <AppHeaderBrand href="#">
        <BrandMark /> Hex-Tech Billing
      </AppHeaderBrand>
      <AppHeaderActions>
        <Button variant="header" size="sm" iconOnly startIcon={<Search />}>
          Search
        </Button>
        <Button variant="header" size="sm" iconOnly startIcon={<Bell />}>
          Notifications
        </Button>
        <Button variant="header" size="sm" iconOnly startIcon={<Settings />}>
          Settings
        </Button>
        <Button variant="header" size="sm" startIcon={<UserRound />} iconOnly="mobile">
          Noé Martin
        </Button>
      </AppHeaderActions>
    </AppHeader>
  ),
};
