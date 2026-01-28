import { CodeXml } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 p-2">
      <CodeXml className="h-8 w-8 text-sidebar-primary" />
      <h2 className="font-headline text-xl font-bold text-sidebar-foreground">
        Interview Prep
      </h2>
    </div>
  );
}
