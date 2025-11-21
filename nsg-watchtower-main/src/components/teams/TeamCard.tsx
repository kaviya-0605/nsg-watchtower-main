// src/components/teams/TeamCard.tsx
import * as React from "react";
import type { NSGGroup } from "@/lib/nsgData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Eye } from "lucide-react";

interface TeamCardProps {
  group: NSGGroup;
  operatives: any[];
  selectedGroup: string;
  setSelectedGroup: (s: string) => void;
}

export default function TeamCard({
  group,
  operatives,
  selectedGroup,
  setSelectedGroup,
}: TeamCardProps) {
  const IconComponent = group.icon;
  const groupOperatives = operatives.filter((op) => op.group === group.code);
  const activeOperatives = groupOperatives.filter(
    (op) => op.status === "active" || op.status === "on-mission"
  ).length;

  return (
    <Card
      key={group.id}
      className={`glass-panel border-border ${group.color} overflow-hidden group hover:shadow-lg transition-all duration-300 ${
        selectedGroup === group.code ? "ring-2 ring-orange-500 shadow-lg" : ""
      }`}
      onClick={() => setSelectedGroup(group.code)}
    >
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-lg ${
                group.id === "51-sag" ? "bg-red-500/20 text-red-500" : ""
              }`}
            >
              <IconComponent className="h-5 w-5" />
            </div>

            <div>
              <h3 className="font-bold text-lg text-foreground">{group.code}</h3>
              <p className="text-muted-foreground text-sm">{group.name}</p>
            </div>
          </div>

          <Badge className="bg-black/30 backdrop-blur-sm border-0">
            {activeOperatives} Active
          </Badge>
        </div>

        <p className="text-foreground text-sm">{group.description}</p>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-muted/30 rounded p-2">
            <div className="font-bold text-foreground">{group.operatives}</div>
            <div className="text-xs text-muted-foreground">Operatives</div>
          </div>
          <div className="bg-muted/30 rounded p-2">
            <div className="font-bold text-foreground">{group.activeMissions}</div>
            <div className="text-xs text-muted-foreground">Active Ops</div>
          </div>
          <div className="bg-muted/30 rounded p-2">
            <div className="font-bold text-foreground">{group.successRate}</div>
            <div className="text-xs text-muted-foreground">Success</div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-foreground text-sm mb-2">Specialized Missions</h4>
          <div className="flex flex-wrap gap-1">
            {group.missions.map((m, i) => (
              <Badge key={i} variant="outline" className="text-xs">
                {m}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-foreground text-sm">Command Contact</h4>
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3 text-muted-foreground" />{" "}
              <span className="text-foreground">{group.contact}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3 w-3 text-muted-foreground" />{" "}
              <span className="text-foreground">{group.phone}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Mail className="h-3 w-3 mr-1" /> Contact
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedGroup(group.code);
            }}
          >
            <Eye className="h-3 w-3 mr-1" /> View Team
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
