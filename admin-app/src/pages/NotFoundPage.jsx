import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

export default function NotFoundPage() {
  return (
    <div className="flex-grow flex items-center justify-center py-20 px-gutter">
      <Card className="max-w-md w-full" bodyClassName="p-8">
        <div className="text-4xl font-mono font-semibold text-primary tabular-nums tracking-tight mb-3">
          404
        </div>
        <h1 className="text-2xl font-headline font-semibold text-on-background tracking-tight mb-2">
          Page not found
        </h1>
        <p className="text-sm font-sans text-on-surface-variant mb-6 leading-relaxed">
          The requested admin page could not be located.
        </p>
        <Link to="/">
          <Button variant="primary" size="md" icon={Home}>
            Return to dashboard
          </Button>
        </Link>
      </Card>
    </div>
  );
}
