export const getStatusColor = (status:string) => {
switch (status) {
case 'active': return 'bg-green-500 text-white';
case 'on-mission': return 'bg-orange-500 text-white';
case 'off-duty': return 'bg-gray-500 text-white';
case 'training': return 'bg-blue-500 text-white';
default: return 'bg-muted text-foreground';
}
};


export const getRoleColor = (role:string) => {
const roleLower = (role||'').toLowerCase();
switch (roleLower) {
case 'commander': return 'from-red-500 to-orange-500';
case 'team leader': return 'from-blue-500 to-cyan-500';
case 'assault specialist': return 'from-purple-500 to-pink-500';
case 'sniper': return 'from-green-500 to-emerald-500';
case 'demolition expert': return 'from-yellow-500 to-amber-500';
case 'medic': return 'from-indigo-500 to-blue-500';
case 'tech specialist': return 'from-gray-500 to-slate-500';
default: return 'from-gray-500 to-slate-500';
}
};


export const getSpecializationIcon = (specialization = '') => {
const specLower = specialization.toLowerCase();
switch (specLower) {
case 'counter-terrorism': return '⚡';
case 'anti-hijack operations': return '✈️';
case 'vip protection & support': return '🛡️';
case 'urban warfare': return '🏢';
case 'reconnaissance': return '🔍';
case 'explosive disposal': return '💣';
case 'electronic warfare': return '📡';
default: return '🎯';
}
};