import { WifiOff } from "lucide-react";
import { Button } from "./Button";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center space-y-4 rounded-2xl border border-alert/30 bg-alert-tint px-6 py-10 text-center">
      <WifiOff aria-hidden="true" className="h-10 w-10 text-alert" />
      <h2 className="text-xl">Samahani, kuna tatizo</h2>
      <p className="max-w-md text-ink">{message}</p>
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry}>
          Jaribu tena
        </Button>
      ) : null}
    </div>
  );
}
