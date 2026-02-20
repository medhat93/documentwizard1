import { Template, categoryBadgeMap } from "@/data/templates";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Plus } from "lucide-react";

interface TemplateCardProps {
  template: Template;
  onPreview: (template: Template) => void;
  onUse: (template: Template) => void;
  tall?: boolean;
}

const DocumentLines = () => (
  <div className="w-[140px] h-[100px] mx-auto mt-4 bg-white/90 rounded shadow-sm p-3 space-y-2">
    <div className="h-[4px] bg-gray-200 rounded w-full" />
    <div className="h-[4px] bg-gray-200 rounded w-4/5" />
    <div className="h-[4px] bg-gray-200 rounded w-full" />
    <div className="h-[4px] bg-gray-200 rounded w-3/5" />
  </div>
);

const TemplateCard = ({ template, onPreview, onUse, tall }: TemplateCardProps) => {
  const badgeLabel = categoryBadgeMap[template.name] || template.category;

  return (
    <Card className="group relative overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
      <div className={`relative bg-gradient-to-br ${template.gradient} ${tall ? "h-[160px]" : "h-[140px]"} rounded-t-lg`}>
        <DocumentLines />
        <div className="absolute inset-0 bg-black/50 rounded-t-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="secondary" size="sm" onClick={() => onUse(template)}>
            Use Template
          </Button>
        </div>
      </div>
      <div className="p-3">
        <p className="font-medium text-sm">{template.name}</p>
        {tall && (
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{template.description}</p>
        )}
        <Badge variant="secondary" className="text-xs mt-1.5">{badgeLabel}</Badge>
      </div>
      {tall && (
        <div className="px-3 pb-3 flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => onPreview(template)}>
            <Eye className="h-3.5 w-3.5 mr-1" /> Preview
          </Button>
          <Button variant="default" size="sm" onClick={() => onUse(template)}>
            <Plus className="h-3.5 w-3.5 mr-1" /> Use
          </Button>
        </div>
      )}
    </Card>
  );
};

export default TemplateCard;
