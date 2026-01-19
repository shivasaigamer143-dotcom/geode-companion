import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-2", className)}>
    <svg
      role="img"
      aria-label="My Geode Companion Logo"
      className="h-8 w-8 text-primary"
      viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      <path d="M13 10h-2v4h4v-4h-2zm2-2h-4v2h4V8zm-2 6H9v2h4v-2zm4-2h-2v4h2v-4z" fill="#192841" />
      <path d="M15 14h2v4h-4v-2h2v-2z" />
    </svg>
    <span className="font-headline text-xl font-bold text-foreground">
      Geode
    </span>
  </div>

);
export default Logo;
