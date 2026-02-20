import { useState, useRef, useCallback, useEffect, DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FilePlus,
  HardDrive,
  LayoutGrid,
  FileStack,
  ArrowRight,
  Search,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { templates, categories, Template } from "@/data/templates";
import { UploadedDocument } from "@/types/document";
import TemplateCard from "@/components/TemplateCard";
import TemplatePreviewDialog from "@/components/TemplatePreviewDialog";
import DocumentQueuePanel from "@/components/DocumentQueuePanel";
import DragDropOverlay from "@/components/DragDropOverlay";

const quickActions = [
  {
    title: "Upload Document",
    description: "PDF, DOCX, PNG, JPG up to 50MB",
    icon: Upload,
    accent: "bg-primary/10 text-primary",
    highlight: true,
    sub: "or drag & drop anywhere",
  },
  {
    title: "Start from Blank",
    description: "Open empty document editor",
    icon: FilePlus,
    accent: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Import from Drive",
    description: "Google Drive, OneDrive, Dropbox",
    icon: HardDrive,
    accent: "bg-orange-500/10 text-orange-600",
  },
  {
    title: "Template Library",
    description: "Browse all templates",
    icon: LayoutGrid,
    accent: "bg-violet-500/10 text-violet-600",
  },
];

const CreateDocument = () => {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDragActive, setIsDragActive] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const templateSectionRef = useRef<HTMLDivElement>(null);
  const dragCounter = useRef(0);

  const addFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const newDocs: UploadedDocument[] = fileArray.map((file, i) => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      progress: 0,
      status: "uploading" as const,
      pageCount: Math.floor(Math.random() * 20) + 1,
    }));
    setDocuments((prev) => [...prev, ...newDocs]);
    setIsPanelOpen(true);
  }, []);

  // Upload simulation
  useEffect(() => {
    const uploading = documents.filter((d) => d.status === "uploading");
    if (uploading.length === 0) return;

    const intervals: NodeJS.Timeout[] = [];
    uploading.forEach((doc, idx) => {
      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          setDocuments((prev) =>
            prev.map((d) => {
              if (d.id !== doc.id) return d;
              const newProgress = d.progress + Math.floor(Math.random() * 11) + 5;
              if (newProgress >= 100) {
                clearInterval(interval);
                return { ...d, progress: 100, status: "complete" as const };
              }
              return { ...d, progress: newProgress };
            })
          );
        }, 200);
        intervals.push(interval);
      }, idx * 300);
      intervals.push(timer as unknown as NodeJS.Timeout);
    });

    return () => intervals.forEach(clearInterval);
  }, [documents.filter((d) => d.status === "uploading").length]);

  const handleDragEnter = (e: DragEvent) => {
    e.preventDefault();
    dragCounter.current++;
    if (e.dataTransfer.types.includes("Files")) setIsDragActive(true);
  };
  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    dragCounter.current--;
    if (dragCounter.current === 0) setIsDragActive(false);
  };
  const handleDragOver = (e: DragEvent) => e.preventDefault();
  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    dragCounter.current = 0;
    setIsDragActive(false);
    if (e.dataTransfer.files.length > 0) addFiles(e.dataTransfer.files);
  };

  const handleQuickAction = (index: number) => {
    if (index === 0) fileInputRef.current?.click();
    if (index === 3) templateSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredTemplates = templates.filter((t) => {
    const matchesCategory = activeCategory === "All" || t.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const recentTemplates = templates.slice(0, 6);

  return (
    <div
      className="h-screen flex flex-col"
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Header */}
      <header className="h-16 border-b bg-background flex items-center justify-between px-6 flex-shrink-0">
        <nav className="flex items-center gap-1.5 text-sm">
          <span className="text-muted-foreground">Documents</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="font-medium">Create New</span>
        </nav>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsPanelOpen(!isPanelOpen)}
          className="relative"
        >
          <FileStack className="h-4 w-4 mr-1.5" />
          Document Queue
          {documents.length > 0 && (
            <Badge className="rounded-full h-5 min-w-[20px] flex items-center justify-center text-xs ml-2">
              {documents.length}
            </Badge>
          )}
        </Button>
      </header>

      {/* Main body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          <div className={`mx-auto transition-all ${isPanelOpen ? "max-w-4xl" : "max-w-5xl"}`}>
            {/* Quick Actions */}
            <section>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action, i) => (
                  <Card
                    key={action.title}
                    className={`p-5 cursor-pointer hover:shadow-md transition-shadow ${
                      action.highlight ? "ring-1 ring-primary/20" : ""
                    }`}
                    onClick={() => handleQuickAction(i)}
                  >
                    <div className={`rounded-full p-3 w-fit ${action.accent}`}>
                      <action.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-sm mt-3">{action.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                    {action.sub && (
                      <p className="text-xs text-muted-foreground/70 mt-1">{action.sub}</p>
                    )}
                  </Card>
                ))}
              </div>
            </section>

            {/* Recent Templates */}
            <section className="mt-10">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Recent Templates</h3>
                <Button
                  variant="link"
                  className="text-sm"
                  onClick={() => templateSectionRef.current?.scrollIntoView({ behavior: "smooth" })}
                >
                  View All <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
              <ScrollArea className="mt-4 w-full">
                <div className="flex gap-4 pb-4">
                  {recentTemplates.map((template) => (
                    <div key={template.id} className="w-[220px] flex-shrink-0">
                      <TemplateCard
                        template={template}
                        onPreview={(t) => { setPreviewTemplate(t); setPreviewOpen(true); }}
                        onUse={() => {}}
                      />
                    </div>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </section>

            {/* Full Template Library */}
            <section className="mt-10" ref={templateSectionRef}>
              <h3 className="text-lg font-semibold">All Templates</h3>
              <div className="relative mt-4 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search templates..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <ToggleGroup
                type="single"
                value={activeCategory}
                onValueChange={(v) => v && setActiveCategory(v)}
                className="mt-4 flex flex-wrap gap-1"
              >
                {categories.map((cat) => (
                  <ToggleGroupItem key={cat} value={cat} className="px-3 py-1.5 text-xs">
                    {cat}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    tall
                    onPreview={(t) => { setPreviewTemplate(t); setPreviewOpen(true); }}
                    onUse={() => {}}
                  />
                ))}
                {filteredTemplates.length === 0 && (
                  <div className="col-span-full py-16 text-center">
                    <p className="text-muted-foreground">No templates found</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </main>

        {/* Right Panel */}
        <AnimatePresence>
          {isPanelOpen && (
            <motion.div
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <DocumentQueuePanel
                documents={documents}
                setDocuments={setDocuments}
                onClose={() => setIsPanelOpen(false)}
                onAddFiles={() => fileInputRef.current?.click()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.docx,.doc,.png,.jpg,.jpeg"
        className="hidden"
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {/* Drag & Drop Overlay */}
      <AnimatePresence>{isDragActive && <DragDropOverlay />}</AnimatePresence>

      {/* Template Preview */}
      <TemplatePreviewDialog
        template={previewTemplate}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        onUse={() => {}}
      />
    </div>
  );
};

export default CreateDocument;
