import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Users } from 'lucide-react';


export default function DeployModal({ newOperative, setNewOperative, onClose, onSubmit } : any) {
return (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
<div className="bg-card border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
<div className="p-6 border-b border-border">
<div className="flex items-center justify-between mb-4">
<h2 className="text-2xl font-bold text-foreground">Deploy New Operative</h2>
<Button variant="ghost" size="sm" onClick={onClose}><X className="h-4 w-4"/></Button>
</div>


<div className="space-y-4">
{/* Form fields (same as original) */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="space-y-2"><label className="text-sm font-medium">Full Name *</label><Input placeholder="e.g., John Carter" value={newOperative.name} onChange={(e:any)=>setNewOperative({...newOperative, name: e.target.value})} /></div>
<div className="space-y-2"><label className="text-sm font-medium">Role *</label><Input placeholder="e.g., Assault Specialist" value={newOperative.role} onChange={(e:any)=>setNewOperative({...newOperative, role: e.target.value})} /></div>
</div>


{/* more fields... keep same structure as original code to save space */}


<div className="flex gap-4 pt-4">
<Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
<Button className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600" onClick={onSubmit}><Users className="h-4 w-4 mr-2"/>Deploy Operative</Button>
</div>
</div>
</div>
</div>
</div>
);
}