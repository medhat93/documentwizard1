import { motion } from "framer-motion";
import { UploadCloud } from "lucide-react";

const DragDropOverlay = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 bg-primary/5 backdrop-blur-sm flex items-center justify-center"
  >
    <div className="border-2 border-dashed border-primary rounded-2xl p-16 flex flex-col items-center">
      <UploadCloud className="h-16 w-16 text-primary" />
      <p className="text-xl font-semibold mt-4">Drop files here to upload</p>
      <p className="text-sm text-muted-foreground mt-2">PDF, DOCX, DOC, PNG, JPG — up to 50MB</p>
    </div>
  </motion.div>
);

export default DragDropOverlay;
