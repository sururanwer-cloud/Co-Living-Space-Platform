import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export function PlaceholderPage({ title, description, badge = "Coming Next" }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Card className="p-8 sm:p-10">
        <Badge tone="purple">{badge}</Badge>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">{description}</p>
      </Card>
    </div>
  );
}
