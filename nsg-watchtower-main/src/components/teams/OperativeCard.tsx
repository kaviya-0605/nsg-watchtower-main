import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Mail, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getRoleColor, getStatusColor, getSpecializationIcon } from '@/lib/nsgHelpers';


export default function OperativeCard({ operative } : { operative: any }) {
return (
<Card className="glass-panel border-border overflow-hidden group hover:shadow-lg transition-all duration-300">
<div className={`bg-gradient-to-r ${getRoleColor(operative.role)} p-4 relative`}>
<div className="absolute top-4 right-4 flex flex-col gap-1"><Badge className="bg-black/30 text-white backdrop-blur-sm border-0 text-xs">{operative.group}</Badge></div>
<div className="flex items-center gap-4">
<Avatar className="h-12 w-12 border-2 border-white/20 shadow-lg"><AvatarImage src={operative.avatar} alt={operative.name} /><AvatarFallback className="bg-white/20 text-white font-bold text-sm">{operative.name.split(' ').map((n:any)=>n[0]).join('')}</AvatarFallback></Avatar>
<div className="text-white"><h3 className="font-bold text-md">{operative.name}</h3><p className="text-white/80 text-xs">{operative.role}</p></div>
</div>
</div>


<CardContent className="p-4 space-y-3">
<div className="flex items-center justify-between">
<Badge className={getStatusColor(operative.status)}>{operative.status.replace('-', ' ').toUpperCase()}</Badge>
<div className="flex items-center gap-1 text-xs text-muted-foreground"><span className="text-sm">{getSpecializationIcon(operative.specialization)}</span>{operative.specialization}</div>
</div>


<div className="grid grid-cols-2 gap-3 text-center">
<div className="bg-muted/30 rounded p-2"><div className="font-bold text-foreground">{operative.activeCases}</div><div className="text-xs text-muted-foreground">Active Ops</div></div>
<div className="bg-muted/30 rounded p-2"><div className="font-bold text-foreground">{operative.missionsCompleted}</div><div className="text-xs text-muted-foreground">Missions</div></div>
</div>


<div className="flex gap-2">
<Button variant="outline" size="sm" className="flex-1 text-xs"><Mail className="h-3 w-3 mr-1"/>Contact</Button>
<Button size="sm" className="flex-1 text-xs bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"><Eye className="h-3 w-3 mr-1"/>Deploy</Button>
</div>
</CardContent>
</Card>
);
}