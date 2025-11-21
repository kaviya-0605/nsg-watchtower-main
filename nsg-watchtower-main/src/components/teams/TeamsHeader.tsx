import { Shield, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';


export default function TeamsHeader({ onDeploy }: { onDeploy: () => void }) {
return (
<div className="flex items-center justify-between">
<div>
<div className="flex items-center gap-3 mb-2">
<div className="p-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg"><Shield className="h-6 w-6 text-white"/></div>
<div>
<h1 className="text-3xl font-bold text-foreground">National Security Guard</h1>
<p className="text-muted-foreground">Black Cats Commando Force</p>
</div>
</div>
</div>
<Button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 gap-2" onClick={onDeploy}>
<Plus className="h-4 w-4" />
Deploy Operative
</Button>
</div>
);
}