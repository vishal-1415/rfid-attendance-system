
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CameraDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studentName: string;
}

export function CameraDialog({ open, onOpenChange, studentName }: CameraDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle> Camera Feed captured - {studentName}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center p-4">
          <div className="bg-gray-200 w-full aspect-video flex items-center justify-center">
            <p className="text-gray-500 text-lg">CCTV Camera Feed</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
