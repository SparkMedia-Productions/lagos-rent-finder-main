import { Home } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Home className="h-7 w-7 text-primary" />
      <h1 className="text-xl font-headline font-bold tracking-tight text-foreground">
        Lagos Rent Finder
      </h1>
    </div>
  );
}
