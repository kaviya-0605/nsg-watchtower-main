import { Target, Plane, Users, Shield, Map, Satellite } from 'lucide-react';


export type NSGGroup = {
id: string; name: string; code: string; specialization: string; description: string; icon: any; color: string; missions: string[]; contact: string; phone: string; location: string; operatives: number; activeMissions: number; successRate: string;
};


export const nsgGroups: NSGGroup[] = [
{ id: '51-sag', name: '51 Special Action Group', code: '51 SAG', specialization: 'Counter-Terrorism', description: 'Primary counter-terrorism operations unit specializing in hostage rescue and terror neutralization', icon: Target, color: 'border-red-500 border-l-4', missions: ['Hostage Rescue','Building Clearance','Terror Neutralization'], contact: 'sag51.command@nsg.gov.in', phone: '+91-11-2671-5100', location: 'New Delhi HQ', operatives: 120, activeMissions: 8, successRate: '99.2%' },
{ id: '52-sag', name: '52 Special Action Group', code: '52 SAG', specialization: 'Anti-Hijack Operations', description: 'Specialized in aircraft and vehicle hijack scenarios with rapid response capabilities', icon: Plane, color: 'border-blue-500 border-l-4', missions: ['Aircraft Assault','Vehicle Intervention','Hostage Extraction'], contact: 'sag52.command@nsg.gov.in', phone: '+91-11-2671-5200', location: 'Indira Gandhi Airport', operatives: 85, activeMissions: 3, successRate: '98.7%' },
{ id: '11-srg', name: '11 Special Ranger Group', code: '11 SRG', specialization: 'Counter-Terror & Logistics', description: 'Ranger unit upgraded to counter-terror role with comprehensive logistics support', icon: Users, color: 'border-green-500 border-l-4', missions: ['Perimeter Security','Logistics Support','Quick Response'], contact: 'srg11.command@nsg.gov.in', phone: '+91-11-2671-1100', location: 'Manesar Base', operatives: 150, activeMissions: 12, successRate: '97.9%' },
{ id: '13-srg', name: '13 Special Ranger Group', code: '13 SRG', specialization: 'VIP Protection & Support', description: 'Elite VIP security and specialized protective operations for high-profile targets', icon: Shield, color: 'border-purple-500 border-l-4', missions: ['VIP Escort','Event Security','Protective Operations'], contact: 'srg13.command@nsg.gov.in', phone: '+91-11-2671-1300', location: 'Raisina Hills', operatives: 95, activeMissions: 15, successRate: '100%' },
{ id: 'scg', name: 'Special Composite Group', code: 'SCG', specialization: 'Regional Operations', description: 'Regional NSG units providing rapid response across major Indian metropolitan hubs', icon: Map, color: 'border-indigo-500 border-l-4', missions: ['Regional Response','Quick Deployment','Area Security'], contact: 'scg.command@nsg.gov.in', phone: '+91-11-2671-7000', location: 'National HQ', operatives: 280, activeMissions: 22, successRate: '98.5%' },
{ id: 'esg', name: 'Electronic Support Group', code: 'ESG', specialization: 'Technical & Communications', description: 'Advanced technical, communications and electronic warfare support for all NSG operations', icon: Satellite, color: 'border-gray-500 border-l-4', missions: ['Signal Intelligence','Electronic Warfare','Comm Support'], contact: 'esg.command@nsg.gov.in', phone: '+91-11-2671-9000', location: 'Electronic Warfare Center', operatives: 65, activeMissions: 18, successRate: '99.8%' }
];


export const regionalUnits = [
{ id: '26-scg', name: '26 SCG Mumbai', location: 'Mumbai', established: '2009', contact: 'scg26.mumbai@nsg.gov.in' },
{ id: '27-scg', name: '27 SCG Chennai', location: 'Chennai', established: '2010', contact: 'scg27.chennai@nsg.gov.in' },
{ id: '28-scg', name: '28 SCG Hyderabad', location: 'Hyderabad', established: '2011', contact: 'scg28.hyderabad@nsg.gov.in' },
{ id: '29-scg', name: '29 SCG Kolkata', location: 'Kolkata', established: '2012', contact: 'scg29.kolkata@nsg.gov.in' },
{ id: '30-scg', name: '30 SCG Gujarat', location: 'Gandhinagar', established: '2013', contact: 'scg30.gujarat@nsg.gov.in' }
];


export const generateOperatives = () => {
const roles = ['Commander','Team Leader','Assault Specialist','Sniper','Demolition Expert','Medic','Tech Specialist'];
const statuses = ['active','on-mission','training','off-duty'];
let operatives:any[] = [];
nsgGroups.forEach(group => {
for (let i = 0; i < Math.max(1, Math.floor(group.operatives / 10)); i++) {
const role = roles[Math.floor(Math.random()*roles.length)];
operatives.push({
id: `${group.code}-${100 + i}`,
name: `Commando ${group.code}-${100 + i}`,
role, status: statuses[Math.floor(Math.random()*statuses.length)],
email: `operative${100 + i}@${group.contact.split('@')[1]}`,
phone: `+91-${9000000000 + Math.floor(Math.random()*100000000)}`,
location: group.location, activeCases: Math.floor(Math.random()*5), avatar: '', specialization: group.specialization, missionsCompleted: Math.floor(Math.random()*50)+10, skills: ['Advanced Combat','Weapon Handling','Tactical Movement'], group: group.code, groupName: group.name, groupColor: group.color
});
}
});
return operatives;
};

