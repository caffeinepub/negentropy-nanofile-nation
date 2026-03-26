import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface ExtremeConfirmDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ExtremeConfirmDialog({ open, onConfirm, onCancel }: ExtremeConfirmDialogProps) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="terminal-card">
        <AlertDialogHeader>
          <AlertDialogTitle className="terminal-text text-primary">Extreme Workload Warning</AlertDialogTitle>
          <AlertDialogDescription className="terminal-text">
            You are about to enable an extreme stress test. This may cause performance issues or browser instability,
            especially on mobile devices. Proceed with caution.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel} className="terminal-button">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="terminal-button">
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
