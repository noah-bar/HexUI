import type { Meta, StoryObj } from '@storybook/react-vite';
import { Building2, UserRound } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from './Avatar';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

// A photo drawn inline, so the story works offline.
const photo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#9aa4b2"/><circle cx="40" cy="31" r="15" fill="#e6e9ec"/><path d="M12 80c3-17 15-26 28-26s25 9 28 26z" fill="#e6e9ec"/></svg>',
  );

/** Initials in pale Flame, in a hexagon. */
export const Default: Story = {
  render: () => (
    <Avatar>
      <AvatarFallback>LM</AvatarFallback>
    </Avatar>
  ),
};

/** The photo once loaded; the initials until then, or if it fails. */
export const WithImage: Story = {
  render: () => (
    <div className="hx:flex hx:items-center hx:gap-3">
      <Avatar>
        <AvatarImage src={photo} alt="Léa Muller" />
        <AvatarFallback>LM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/missing.png" alt="Marc Rochat" />
        <AvatarFallback>MR</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>
          <UserRound />
        </AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:items-center hx:gap-3">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>LM</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

/** `square`: a company, next to people. */
export const Company: Story = {
  render: () => (
    <div className="hx:flex hx:items-center hx:gap-3 hx:text-14">
      <Avatar shape="square">
        <AvatarFallback>
          <Building2 />
        </AvatarFallback>
      </Avatar>
      Muller SA
    </div>
  ),
};

/** Each avatar sits in a surface-colored hexagon, so the stack stays readable. */
export const Group: Story = {
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarImage src={photo} alt="Léa Muller" />
        <AvatarFallback>LM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MR</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>SB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback className="hx:type-data hx:font-medium">+4</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  ),
};
