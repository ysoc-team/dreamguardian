import { Button } from "@/components/ui/button";
import { useTTS } from "@/hooks/useTTS";

type Props = {
  icon: string;
  title: string;
  desc: string;
  onComplete?: () => void;
  onDismiss?: () => void;
  speakEnabled?: boolean;
};

export default function TipCard({ icon, title, desc, onComplete, onDismiss, speakEnabled = true }: Props) {
  const { speak } = useTTS(speakEnabled);
  return (
    <div className="group card-glow rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div className="text-2xl" aria-hidden>{icon}</div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => speak(`${title}. ${desc}`)}>Read</Button>
          {onDismiss && (
            <Button variant="ghost" size="sm" onClick={onDismiss}>Dismiss</Button>
          )}
        </div>
      </div>
      <div className="mt-2 font-semibold">{title}</div>
      <div className="text-sm text-muted-foreground">{desc}</div>
      <div className="mt-4">
        <Button className="btn-glow" size="sm" onClick={onComplete}>Mark Completed</Button>
      </div>
    </div>
  );
}
