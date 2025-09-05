import { DataExportAdvanced } from "@/components/DataExportAdvanced";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Database } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Export = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="sm"
              className="text-white border-white/30 mr-3"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center">
              <Database className="w-8 h-8 mr-3" />
              <div>
                <h1 className="text-xl font-bold">Data Export & Reports</h1>
                <p className="text-sm opacity-90">Export DWLR network data</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <DataExportAdvanced />
      </div>
    </div>
  );
};