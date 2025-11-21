import { Card, CardContent } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import { Badge } from '@/components/ui/badge';


export default function RegionalUnits({ regionalUnits } : { regionalUnits: any[] }) {
return (
<Card className="glass-panel border-border border-l-4 border-indigo-500">
<CardContent className="p-6">
<div className="flex items-center justify-between mb-4">
<h3 className="text-lg font-bold text-foreground flex items-center gap-2">Regional Composite Groups</h3>
<Badge variant="outline">{regionalUnits.length} Regional Hubs</Badge>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
{regionalUnits.map(unit => (
<Card key={unit.id} className="glass-panel border-border p-4 hover:shadow-md transition-all">
<div className="text-center">
<div className="font-semibold text-foreground text-sm mb-1">{unit.name}</div>
<div className="text-xs text-muted-foreground mb-2">{unit.location}</div>
<div className="flex items-center gap-1 justify-center text-xs text-muted-foreground mb-3"><Mail className="h-3 w-3"/>{unit.contact}</div>
<Badge variant="outline" className="text-xs">Est. {unit.established}</Badge>
</div>
</Card>
))}
</div>
</CardContent>
</Card>
);
}