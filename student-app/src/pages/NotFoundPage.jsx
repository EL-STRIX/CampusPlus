import { Home } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

export default function NotFoundPage() {
  return (
    <div className="flex-grow flex items-center justify-center py-20 px-gutter">
      <Card className="max-w-md w-full text-center" padding="lg">
        <div className="text-5xl font-mono font-semibold text-primary tabular-nums tracking-tight mb-3">
          404
        </div>
        <h1 className="text-2xl font-headline font-semibold text-on-background tracking-tight mb-2">
          Page not found
        </h1>
        <p className="text-sm text-on-surface-variant leading-relaxed mb-7">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            to="/"
            variant="primary"
            size="md"
            icon={<Home className="w-4 h-4" strokeWidth={1.75} />}
          >
            Back to home
          </Button>
          <Button to="/track" variant="outline" size="md">
            Track a report
          </Button>
        </div>
      </Card>
    </div>
  );
}
