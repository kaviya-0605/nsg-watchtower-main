import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileVideo, Sparkles } from "lucide-react";

export default function UploadSummarize() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Upload & AI Summarize</h1>
        <p className="text-muted-foreground">Upload video footage for AI-powered analysis</p>
      </div>

      {/* Upload Area */}
      <Card className="glass-panel border-border border-dashed border-2 p-12">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="h-20 w-20 rounded-full bg-accent flex items-center justify-center">
            <Upload className="h-10 w-10 text-muted-foreground" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Drop files or folders here
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Supports MP4, AVI, MOV and other video formats
            </p>
            <Button className="bg-threat hover:bg-threat/90">
              <FileVideo className="h-4 w-4 mr-2" />
              Browse Files
            </Button>
          </div>
        </div>
      </Card>

      {/* AI Summary Preview */}
      <Card className="glass-panel border-border p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-tactical" />
          <h3 className="text-lg font-semibold text-foreground">AI Summary Example</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-2">Event Timeline</h4>
              <div className="space-y-2">
                {[
                  { time: "00:00:12", event: "Individual enters frame" },
                  { time: "00:01:34", event: "Suspicious behavior detected" },
                  { time: "00:02:45", event: "Object identification: weapon" },
                  { time: "00:03:12", event: "Alert triggered" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 text-sm">
                    <span className="text-tactical font-mono">{item.time}</span>
                    <span className="text-muted-foreground">{item.event}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground mb-2">Activity Heatmap</h4>
              <div className="h-24 rounded-lg bg-gradient-to-r from-tactical/20 via-warning/20 to-threat/20 flex items-end gap-1 p-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-tactical rounded-t"
                    style={{ height: `${Math.random() * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">Key Moment Snapshots</h4>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-video rounded-lg bg-muted" />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 rounded-lg bg-accent">
          <h4 className="text-sm font-semibold text-foreground mb-2">Summary Report</h4>
          <p className="text-sm text-muted-foreground">
            Video analysis detected potential threat at 00:02:45. Subject identified carrying 
            suspicious object classified as firearm with 94% confidence. Recommended immediate 
            response and evidence preservation.
          </p>
        </div>
      </Card>
    </div>
  );
}
