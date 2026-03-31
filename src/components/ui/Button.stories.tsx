import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "destructive"],
      description: "Visual style of the button",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the button",
    },
    iconOnly: {
      control: "boolean",
      description: "Square shape for icon-only buttons",
    },
    isDisabled: {
      control: "boolean",
      description: "Disable the button (React Aria)",
    },
    children: {
      control: "text",
    },
  },
  args: {
    children: "Button",
    isDisabled: false,
    iconOnly: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Single stories ─────────────────────────────────────────────────────────
export const Primary: Story = {
  args: { variant: "primary", size: "md" },
};

export const Secondary: Story = {
  args: { variant: "secondary", size: "md" },
};

export const Outline: Story = {
  args: { variant: "outline", size: "md" },
};

export const Ghost: Story = {
  args: { variant: "ghost", size: "md" },
};

export const Destructive: Story = {
  args: { variant: "destructive", size: "md" },
};

export const Disabled: Story = {
  args: { variant: "primary", size: "md", isDisabled: true },
};

export const SmallSize: Story = {
  args: { variant: "primary", size: "sm" },
};

export const LargeSize: Story = {
  args: { variant: "primary", size: "lg" },
};

export const IconOnly: Story = {
  args: { variant: "primary", size: "md", iconOnly: true, children: "+" },
};

// ── All Variants ───────────────────────────────────────────────────────────
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-8 bg-surface min-w-[480px]">
      <section>
        <p className="text-xs font-semibold text-content-secondary uppercase tracking-widest mb-3">
          Variants
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </section>

      <section>
        <p className="text-xs font-semibold text-content-secondary uppercase tracking-widest mb-3">
          Sizes
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </div>
      </section>

      <section>
        <p className="text-xs font-semibold text-content-secondary uppercase tracking-widest mb-3">
          States
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary">Normal</Button>
          <Button variant="primary" isDisabled>Disabled</Button>
          <Button variant="secondary" isDisabled>Disabled</Button>
        </div>
      </section>

      <section>
        <p className="text-xs font-semibold text-content-secondary uppercase tracking-widest mb-3">
          Icon Only
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary"   iconOnly size="sm" aria-label="Add">+</Button>
          <Button variant="primary"   iconOnly size="md" aria-label="Add">+</Button>
          <Button variant="primary"   iconOnly size="lg" aria-label="Add">+</Button>
          <Button variant="secondary" iconOnly size="md" aria-label="Menu">☰</Button>
          <Button variant="ghost"     iconOnly size="md" aria-label="Close">✕</Button>
        </div>
      </section>
    </div>
  ),
};
