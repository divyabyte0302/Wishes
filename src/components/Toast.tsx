import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-fade-in"
    >
      <div className="flex items-center gap-2.5 rounded-md border border-[#DFB468]/40 bg-[#151822]/95 px-4 py-2.5 text-sm font-medium text-[#F4F0E8] shadow-xl backdrop-blur-md">
        <Check className="h-4 w-4 shrink-0 text-[#DFB468]" aria-hidden="true" />
        <span className="whitespace-nowrap">{message}</span>
      </div>
    </div>
  );
}
