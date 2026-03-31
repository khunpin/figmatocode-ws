import { Button } from "./Button";

export function ButtonDemo() {
  return (
    <div className="min-h-screen bg-surface p-10 font-sans">
      <h1 className="text-2xl font-bold text-content mb-8">Button</h1>

      {/* Variants */}
      <section className="mb-10">
        <h2 className="text-sm font-semibold text-content-secondary uppercase tracking-widest mb-4">
          Variants
        </h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </section>

      {/* Sizes */}
      <section className="mb-10">
        <h2 className="text-sm font-semibold text-content-secondary uppercase tracking-widest mb-4">
          Sizes
        </h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      {/* States */}
      <section className="mb-10">
        <h2 className="text-sm font-semibold text-content-secondary uppercase tracking-widest mb-4">
          States
        </h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary">Normal</Button>
          <Button variant="primary" isDisabled>Disabled</Button>
          <Button variant="secondary" isDisabled>Disabled</Button>
        </div>
      </section>

      {/* Icon Only */}
      <section className="mb-10">
        <h2 className="text-sm font-semibold text-content-secondary uppercase tracking-widest mb-4">
          Icon Only
        </h2>
        <div className="flex flex-wrap gap-3 items-center">
          <Button variant="primary" iconOnly size="sm" aria-label="Add">+</Button>
          <Button variant="primary" iconOnly size="md" aria-label="Add">+</Button>
          <Button variant="primary" iconOnly size="lg" aria-label="Add">+</Button>
          <Button variant="ghost" iconOnly aria-label="Close">✕</Button>
        </div>
      </section>
    </div>
  );
}
