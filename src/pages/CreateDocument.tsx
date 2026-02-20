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
  FolderOpen,
  FileText,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  libraryTemplates,
  userTemplates,
  libraryCategories,
  myTemplateCategories,
  Template,
} from "@/data/templates";
import { UploadedDocument } from "@/types/document";
import TemplateCard from "@/components/TemplateCard";
import TemplatePreviewDialog from "@/components/TemplatePreviewDialog";
import DocumentQueuePanel from "@/components/DocumentQueuePanel";
import DragDropOverlay from "@/components/DragDropOverlay";
import ScrollableCategoryFilter from "@/components/ScrollableCategoryFilter";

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
    title: "Browse Library",
    description: "Browse curated templates",
    icon: LayoutGrid,
    accent: "bg-violet-500/10 text-violet-600",
  },
];

const recentTemplates = [
  { ...libraryTemplates[0], isRecent: true },
  { ...userTemplates[0], isRecent: true },
  { ...libraryTemplates[1], isRecent: true },
  { ...userTemplates[4], isRecent: true },
  { ...libraryTemplates[2], isRecent: true },
  { ...libraryTemplates[3], isRecent: true },
];

const CreateDocument = () => {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isDragActive, setIsDragActive] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("my-templates");

  // My Templates tab state
  const [mySearchQuery, setMySearchQuery] = useState("");
  const [myCategory, setMyCategory] = useState("All");

  // Library tab state
  const [libSearchQuery, setLibSearchQuery] = useState("");
  const [libCategory, setLibCategory] = useState("All");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const templateSectionRef = useRef<HTMLDivElement>(null);
  const dragCounter = useRef(0);

  const addFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const newDocs: UploadedDocument[] = fileArray.map((file) => ({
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

    const intervals: ReturnType<typeof setTimeout>[] = [];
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
      intervals.push(timer);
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
    if (index === 3) {
      templateSectionRef.current?.scrollIntoView({ behavior: "smooth" });
      setActiveTab("library");
    }
  };

  // Filtered templates
  const filteredMyTemplates = userTemplates.filter((t) => {
    const matchCat = myCategory === "All" || t.category === myCategory;
    const matchSearch =
      mySearchQuery === "" ||
      t.name.toLowerCase().includes(mySearchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(mySearchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredLibTemplates = libraryTemplates.filter((t) => {
    const matchCat = libCategory === "All" || t.category === libCategory;
    const matchSearch =
      libSearchQuery === "" ||
      t.name.toLowerCase().includes(libSearchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(libSearchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const openPreview = (t: Template) => {
    setPreviewTemplate(t);
    setPreviewOpen(true);
  };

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
                        showSourceBadge
                        onPreview={openPreview}
                        onUse={() => {}}
                      />
                    </div>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </section>

            {/* Tabbed Template Section */}
            <section className="mt-10" ref={templateSectionRef}>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="bg-transparent border-b w-full justify-start rounded-none h-auto p-0 gap-0">
                  <TabsTrigger
                    value="my-templates"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-sm"
                  >
                    <FolderOpen className="h-4 w-4" />
                    My Templates
                    <span className="text-muted-foreground">({userTemplates.length})</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="library"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-sm"
                  >
                    <LayoutGrid className="h-4 w-4" />
                    Template Library
                    <Sparkles className="h-3 w-3 text-amber-500" />
                  </TabsTrigger>
                </TabsList>

                {/* My Templates Tab */}
                <TabsContent value="my-templates" className="mt-4">
                  <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search my templates..."
                      className="pl-10"
                      value={mySearchQuery}
                      onChange={(e) => setMySearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="mt-3">
                    <ScrollableCategoryFilter
                      categories={myTemplateCategories}
                      value={myCategory}
                      onChange={setMyCategory}
                    />
                  </div>

                  {filteredMyTemplates.length > 0 ? (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredMyTemplates.map((template) => (
                        <TemplateCard
                          key={template.id}
                          template={template}
                          tall
                          onPreview={openPreview}
                          onUse={() => {}}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="mt-16 flex flex-col items-center text-center">
                      <FileText className="h-12 w-12 text-muted-foreground/30" />
                      <p className="text-sm font-medium text-muted-foreground mt-4">No templates yet</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Save a document as a template to reuse it later
                      </p>
                      <Button
                        variant="link"
                        size="sm"
                        className="mt-3"
                        onClick={() => setActiveTab("library")}
                      >
                        Browse Template Library <ArrowRight className="h-3.5 w-3.5 ml-1" />
                      </Button>
                    </div>
                  )}
                </TabsContent>

                {/* Template Library Tab */}
                <TabsContent value="library" className="mt-4">
                  <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search template library..."
                      className="pl-10"
                      value={libSearchQuery}
                      onChange={(e) => setLibSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="mt-3">
                    <ScrollableCategoryFilter
                      categories={libraryCategories}
                      value={libCategory}
                      onChange={setLibCategory}
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredLibTemplates.map((template) => (
                      <TemplateCard
                        key={template.id}
                        template={template}
                        tall
                        onPreview={openPreview}
                        onUse={() => {}}
                      />
                    ))}
                    {filteredLibTemplates.length === 0 && (
                      <div className="col-span-full py-16 text-center">
                        <p className="text-muted-foreground">No templates found</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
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
