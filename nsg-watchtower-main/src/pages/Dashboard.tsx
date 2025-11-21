
// import { mockAlerts, mockCameras } from "@/lib/mockData";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Eye,
//   CheckCircle2,
//   AlertTriangle
// } from "lucide-react";

// export default function Dashboard() {
//   const getSeverityColor = (severity: string) => {
//     switch (severity) {
//       case "critical": return "bg-threat text-white tactical-glow";
//       case "high": return "bg-warning text-black warning-glow";
//       case "medium": return "bg-amber text-black";
//       default: return "bg-muted text-foreground";
//     }
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "active": return "text-threat";
//       case "investigating": return "text-warning";
//       case "monitoring": return "text-amber";
//       default: return "text-muted-foreground";
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Page Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-foreground mb-2">Command Dashboard</h1>
//         <p className="text-muted-foreground">Real-time surveillance and threat monitoring</p>
//       </div>

//       {/* 🔥 Live Camera First */}
//       <div>
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="text-xl font-bold text-foreground">Live Camera Feeds</h2>
//           <div className="flex items-center gap-2 text-sm text-muted-foreground">
//             <div className="h-2 w-2 rounded-full bg-tactical animate-pulse-slow" />
//             {mockCameras.length} Cameras Active
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {mockCameras.map((camera) => (
//             <Card key={camera.id} className="glass-panel border-border overflow-hidden group cursor-pointer hover:border-threat transition-all">
//               <div className="relative aspect-video bg-muted">
//                 <img 
//                   src={camera.feed} 
//                   alt={camera.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <Badge 
//                   className={`absolute top-2 right-2 text-[10px] ${
//                     camera.status === 'online' 
//                       ? 'bg-tactical text-white' 
//                       : 'bg-warning text-black'
//                   }`}
//                 >
//                   {camera.status === 'online' ? "LIVE" : "MAINTENANCE"}
//                 </Badge>
//               </div>
//               <CardContent className="p-3">
//                 <h3 className="font-semibold text-sm text-foreground">{camera.name}</h3>
//                 <p className="text-xs text-muted-foreground">{camera.location}</p>
//                 <p className="text-[10px] text-muted-foreground mt-1">{camera.id}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* 🛑 Critical Alerts Below Live Feeds */}
//       <div>
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
//             <AlertTriangle className="h-5 w-5 text-threat" />
//             Critical Alerts
//           </h2>
//           <Button variant="outline" size="sm">View All</Button>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-[1050px] mx-auto">
//           {mockAlerts.map((alert) => (
//             <Card key={alert.id} className="glass-panel border-border overflow-hidden">
//               <div className="flex gap-4 p-4">
//                 <div className="relative w-40 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
//                   <img
//                     src={alert.snapshot}
//                     alt={alert.type}
//                     className="w-full h-full object-cover"
//                   />
//                   <Badge className={`absolute top-2 left-2 ${getSeverityColor(alert.severity)} text-[10px]`}>
//                     {alert.severity.toUpperCase()}
//                   </Badge>
//                 </div>

//                 <div className="flex-1 flex flex-col">
//                   <div className="flex items-start justify-between mb-2">
//                     <div>
//                       <h3 className="font-semibold text-foreground">{alert.type}</h3>
//                       <p className="text-xs text-muted-foreground">{alert.camera}</p>
//                     </div>
//                     <span className={`text-xs font-medium ${getStatusColor(alert.status)}`}>
//                       {alert.status.toUpperCase()}
//                     </span>
//                   </div>

//                   <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>

//                   <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
//                     <span>{alert.location}</span>
//                     <span>•</span>
//                     <span>{new Date(alert.timestamp).toLocaleTimeString()}</span>
//                   </div>

//                   <div className="flex gap-2 mt-auto">
//                     <Button size="sm" variant="outline" className="flex-1">
//                       <Eye className="h-3 w-3 mr-1" />
//                       View
//                     </Button>
//                     <Button size="sm" variant="outline" className="flex-1">
//                       <CheckCircle2 className="h-3 w-3 mr-1" />
//                       Mark Safe
//                     </Button>
//                     <Button size="sm" className="flex-1 bg-threat hover:bg-threat/90">
//                       Add to Evidence
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }












// import { mockAlerts, mockCameras } from "@/lib/mockData";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { useState } from "react";
// import {
//   Eye,
//   AlertTriangle,
//   Flame,
//   Shield,
//   Users,
//   ChevronDown,
//   ChevronUp
// } from "lucide-react";

// export default function Dashboard() {
//   const [expandedAlert, setExpandedAlert] = useState(null);

//   const alerts = [
//     {
//       id: 1,
//       type: "FIRE BLAST DETECTED",
//       location: "Hospital Wing A - Emergency Department",
//       severity: "critical",
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-004",
//       details: {
//         fireIntensity: "High",
//         evacuationStatus: "In Progress",
//         protocols: [
//           { text: "Activate fire suppression system", completed: true },
//           { text: "Initiate evacuation", completed: false },
//           { text: "Contact emergency services", completed: false }
//         ],
//         note: "Patients in critical condition require immediate assistance"
//       }
//     },
//     {
//       id: 2,
//       type: "WEAPON DETECTED",
//       location: "Main Entrance - Security Checkpoint", 
//       severity: "critical",
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-001",
//       details: {
//         weaponType: "Firearm",
//         confidence: "92%",
//         protocols: [
//           { text: "Lockdown perimeter", completed: true },
//           { text: "Dispatch armed response", completed: false },
//           { text: "Secure vulnerable areas", completed: false }
//         ],
//         note: "Consider extra security personnel and sniffer dogs"
//       }
//     },
//     {
//       id: 3,
//       type: "MISSING PERSON DETECTED",
//       location: "Children's Ward - Floor 3",
//       severity: "high", 
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-003",
//       details: {
//         missingSince: "15:30",
//         lastSeen: "Play Area",
//         protocols: [
//           { text: "Review camera footage", completed: true },
//           { text: "Search nearby areas", completed: false },
//           { text: "Notify security teams", completed: false }
//         ],
//         note: "Child has medical condition - urgent location required"
//       }
//     }
//   ];

//   const getAlertIcon = (type: string) => {
//     switch (type.toLowerCase()) {
//       case "fire blast detected":
//         return <Flame className="h-4 w-4" />;
//       case "weapon detected":
//         return <Shield className="h-4 w-4" />;
//       case "missing person detected":
//         return <Users className="h-4 w-4" />;
//       default:
//         return <AlertTriangle className="h-4 w-4" />;
//     }
//   };

//   const toggleAlert = (alertId) => {
//     setExpandedAlert(expandedAlert === alertId ? null : alertId);
//   };

//   const highlightDetection = (text) => {
//     const words = text.split(' ');
//     return words.map((word, index) => 
//       word === 'FIRE' || word === 'WEAPON' || word === 'MISSING' ? (
//         <span key={index} className="text-threat font-bold">{word} </span>
//       ) : (
//         <span key={index}>{word} </span>
//       )
//     );
//   };

//   return (
//     <div className="space-y-4">
//       {/* Page Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-foreground mb-1">Command Dashboard</h1>
//         <p className="text-sm text-muted-foreground">Real-time surveillance and threat monitoring</p>
//       </div>

//       {/* 🚨 Alerts Section */}
//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
//             <AlertTriangle className="h-4 w-4 text-threat" />
//             Active Alerts
//           </h2>
//           <Button variant="outline" size="sm">View All</Button>
//         </div>

//         <div className="space-y-3">
//           {alerts.map((alert) => (
//             <Card key={alert.id} className="glass-panel border-border">
//               <CardContent className="p-3">
//                 <div className="flex items-start gap-3">
//                   {/* Wider Alert Image */}
//                   <div className="flex-shrink-0 w-48 h-28 relative rounded-lg overflow-hidden bg-muted">
//                     <img 
//                       src={alert.image} 
//                       alt={alert.type}
//                       className="w-full h-full object-cover"
//                     />
//                     <Badge className={`absolute top-1 right-1 text-[10px] ${
//                       alert.severity === 'critical' 
//                         ? 'bg-threat text-white' 
//                         : 'bg-warning text-black'
//                     }`}>
//                       {alert.severity.toUpperCase()}
//                     </Badge>
//                   </div>

//                   {/* Alert Content */}
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-start justify-between mb-1">
//                       <div className="flex items-center gap-2">
//                         {getAlertIcon(alert.type)}
//                         <h3 className="font-bold text-base text-foreground">
//                           {highlightDetection(alert.type)}
//                         </h3>
//                       </div>
//                       <Badge variant="outline" className="text-xs">
//                         {alert.cameraId}
//                       </Badge>
//                     </div>
                    
//                     <p className="text-xs text-muted-foreground mb-2">{alert.location}</p>

//                     {/* Quick Details */}
//                     <div className="grid grid-cols-2 gap-2 mb-2 text-xs">
//                       {Object.entries(alert.details).map(([key, value]) => {
//                         if (key === 'protocols' || key === 'note') return null;
//                         return (
//                           <div key={key} className="flex justify-between">
//                             <span className="text-muted-foreground capitalize">
//                               {key.replace(/([A-Z])/g, ' $1')}:
//                             </span>
//                             <span className="font-semibold">{value}</span>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     {/* Note Section */}
//                     <div className="mb-2">
//                       <p className="text-xs text-muted-foreground">
//                         <span className="font-semibold">Note:</span> {alert.details.note}
//                       </p>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex gap-2">
//                       <Button 
//                         size="sm" 
//                         className="bg-threat hover:bg-threat/90 text-white text-xs h-7"
//                       >
//                         Assigned to Teams
//                       </Button>
//                       <Button 
//                         size="sm" 
//                         variant="outline"
//                         onClick={() => toggleAlert(alert.id)}
//                         className="flex items-center gap-1 text-xs h-7"
//                       >
//                         <Eye className="h-3 w-3" />
//                         View Details
//                         {expandedAlert === alert.id ? (
//                           <ChevronUp className="h-3 w-3" />
//                         ) : (
//                           <ChevronDown className="h-3 w-3" />
//                         )}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Expanded Details */}
//                 {expandedAlert === alert.id && (
//                   <div className="mt-3 pt-3 border-t border-border">
//                     <div className="grid grid-cols-2 gap-4">
//                       {/* Live Feed */}
//                       <div>
//                         <h4 className="font-semibold text-sm mb-2">Live Feed</h4>
//                         <div className="aspect-video bg-black rounded-lg overflow-hidden">
//                           <img
//                             src={mockCameras.find(cam => cam.id === alert.cameraId)?.feed || "/api/placeholder/400/225"}
//                             alt="Live Feed"
//                             className="w-full h-full object-cover"
//                           />
//                           <Badge className="absolute bottom-2 left-2 bg-threat text-white text-xs">
//                             LIVE
//                           </Badge>
//                         </div>
//                       </div>

//                       {/* Protocols */}
//                       <div>
//                         <h4 className="font-semibold text-sm mb-2">Security Protocols</h4>
//                         <div className="space-y-2">
//                           {alert.details.protocols.map((protocol, index) => (
//                             <div key={index} className="flex items-center gap-2 text-sm">
//                               <div className={`w-4 h-4 border rounded flex items-center justify-center ${
//                                 protocol.completed 
//                                   ? 'bg-tactical border-tactical' 
//                                   : 'border-border'
//                               }`}>
//                                 {protocol.completed && (
//                                   <div className="w-2 h-2 bg-white rounded-sm" />
//                                 )}
//                               </div>
//                               <span className={protocol.completed ? 'text-muted-foreground line-through' : ''}>
//                                 {protocol.text}
//                               </span>
//                             </div>
//                           ))}
//                         </div>

//                         {/* Additional Actions */}
//                         <div className="mt-4 flex gap-2">
//                           <Button size="sm" variant="outline" className="text-xs h-7 flex-1">
//                             Acknowledge
//                           </Button>
//                           <Button size="sm" variant="outline" className="text-xs h-7 flex-1">
//                             False Alert
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* 🔥 Live Camera Feeds */}
//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <h2 className="text-lg font-bold text-foreground">Live Camera Feeds</h2>
//           <div className="flex items-center gap-2 text-xs text-muted-foreground">
//             <div className="h-2 w-2 rounded-full bg-tactical animate-pulse" />
//             {mockCameras.length} Cameras Active
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
//           {mockCameras.map((camera) => (
//             <Card 
//               key={camera.id} 
//               className="glass-panel border-border overflow-hidden group cursor-pointer hover:border-threat transition-all"
//             >
//               <div className="relative aspect-video bg-muted">
//                 <img 
//                   src={camera.feed} 
//                   alt={camera.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <Badge 
//                   className={`absolute top-2 right-2 text-[10px] ${
//                     camera.status === 'online' 
//                       ? 'bg-tactical text-white' 
//                       : 'bg-warning text-black'
//                   }`}
//                 >
//                   {camera.status === 'online' ? "LIVE" : "OFFLINE"}
//                 </Badge>
//               </div>
//               <CardContent className="p-2">
//                 <h3 className="font-semibold text-sm text-foreground">{camera.name}</h3>
//                 <p className="text-xs text-muted-foreground">{camera.location}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }











// import { mockAlerts, mockCameras } from "@/lib/mockData";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { useState } from "react";
// import {
//   Eye,
//   AlertTriangle,
//   Flame,
//   Shield,
//   Users,
//   ChevronDown,
//   ChevronUp
// } from "lucide-react"; // ✅ Corrected import

// export default function Dashboard() {
//   const [expandedAlert, setExpandedAlert] = useState(null);

//   const alerts = [
//     {
//       id: 1,
//       type: "FIRE BLAST DETECTED",
//       location: "Hospital Wing A",
//       area: "Emergency Department",
//       severity: "critical",
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-004",
//       details: {
//         intensity: "High",
//         status: "Active Emergency",
//         protocols: [
//           { text: "Activate fire suppression system", completed: false },
//           { text: "Initiate evacuation", completed: true },
//           { text: "Contact emergency services", completed: false }
//         ],
//         note: "Patients in critical condition require immediate assistance",
//         aiDetection: "Fire Detection: High Confidence"
//       }
//     },
//     {
//       id: 2,
//       type: "WEAPON DETECTED",
//       location: "Main Entrance", 
//       area: "Security Checkpoint",
//       severity: "critical",
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-001",
//       details: {
//         weaponType: "Firearm",
//         confidence: "92%",
//         protocols: [
//           { text: "Lockdown perimeter", completed: true },
//           { text: "Dispatch armed response", completed: false },
//           { text: "Secure vulnerable areas", completed: false }
//         ],
//         note: "Consider extra security personnel",
//         aiDetection: "Weapon Detection: High Confidence"
//       }
//     },
//     {
//       id: 3,
//       type: "MISSING PERSON DETECTED",
//       location: "Children's Ward",
//       area: "Floor 3 - West Wing",
//       severity: "high", 
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-003",
//       details: {
//         missingSince: "15:30",
//         lastSeen: "Play Area",
//         protocols: [
//           { text: "Review camera footage", completed: true },
//           { text: "Search nearby areas", completed: false },
//           { text: "Notify security teams", completed: false }
//         ],
//         note: "Child has medical condition - urgent location required",
//         aiDetection: "Person Detection: High Priority",
//         match: "P-4231 (Sarah Johnson)"
//       }
//     }
//   ];

//   const getAlertIcon = (type: string) => {
//     switch (type.toLowerCase()) {
//       case "fire blast detected":
//         return <Flame className="h-4 w-4" />;
//       case "weapon detected":
//         return <Shield className="h-4 w-4" />;
//       case "missing person detected":
//         return <Users className="h-4 w-4" />;
//       default:
//         return <AlertTriangle className="h-4 w-4" />;
//     }
//   };

//   const toggleAlert = (alertId) => {
//     setExpandedAlert(expandedAlert === alertId ? null : alertId);
//   };

//   const highlightDetection = (text) => {
//     const words = text.split(' ');
//     return words.map((word, index) => 
//       word === 'FIRE' || word === 'WEAPON' || word === 'MISSING' ? (
//         <span key={index} className="text-threat font-bold">{word} </span>
//       ) : (
//         <span key={index}>{word} </span>
//       )
//     );
//   };

//   return (
//     <div className="space-y-4">
//       {/* Page Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-foreground mb-1">Command Dashboard</h1>
//         <p className="text-sm text-muted-foreground">Real-time surveillance and threat monitoring</p>
//       </div>

//       {/* 🚨 Alerts Section */}
//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
//             <AlertTriangle className="h-4 w-4 text-threat" />
//             Active Alerts
//           </h2>
//           <Button variant="outline" size="sm">View All</Button>
//         </div>

//         <div className="space-y-3">
//           {alerts.map((alert) => (
//             <Card key={alert.id} className="glass-panel border-border">
//               <CardContent className="p-3">
//                 {/* Header Section */}
//                 <div className="bg-threat/10 border-b border-threat/20 -mx-3 -mt-3 px-3 py-2 mb-3">
//                   <div className="flex items-center gap-2 mb-1">
//                     {getAlertIcon(alert.type)}
//                     <h3 className="font-bold text-base">
//                       {highlightDetection(alert.type)}
//                     </h3>
//                   </div>
//                   <Badge className="bg-threat text-white text-xs">
//                     {alert.details.aiDetection}
//                   </Badge>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   {/* Alert Image */}
//                   <div className="flex-shrink-0 w-48 h-28 relative rounded-lg overflow-hidden bg-muted">
//                     <img 
//                       src={alert.image} 
//                       alt={alert.type}
//                       className="w-full h-full object-cover"
//                     />
//                     <Badge className={`absolute top-1 right-1 text-[10px] ${
//                       alert.severity === 'critical' 
//                         ? 'bg-threat text-white' 
//                         : 'bg-warning text-black'
//                     }`}>
//                       {alert.severity.toUpperCase()}
//                     </Badge>
//                   </div>

//                   {/* Alert Content */}
//                   <div className="flex-1 min-w-0">
//                     {/* Location */}
//                     <div className="mb-3">
//                       <h4 className="font-semibold text-foreground text-sm">{alert.location}</h4>
//                       <p className="text-xs text-muted-foreground">{alert.area}</p>
//                     </div>

//                     {/* Status Details */}
//                     <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
//                       {Object.entries(alert.details).map(([key, value]) => {
//                         if (['protocols', 'note', 'aiDetection', 'match'].includes(key)) return null;
//                         return (
//                           <div key={key} className="flex justify-between">
//                             <span className="text-muted-foreground capitalize">
//                               {key.replace(/([A-Z])/g, ' $1')}:
//                             </span>
//                             <span className="font-semibold">{value}</span>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     {/* Match Info for Missing Person */}
//                     {alert.details.match && (
//                       <div className="mb-2 p-2 bg-muted/30 rounded text-xs">
//                         <strong>Match:</strong> {alert.details.match}
//                       </div>
//                     )}

//                     {/* Note Section */}
//                     <div className="mb-3">
//                       <p className="text-xs text-muted-foreground">
//                         <strong>Note:</strong> {alert.details.note}
//                       </p>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex gap-2">
//                       <Button 
//                         size="sm" 
//                         className="bg-threat hover:bg-threat/90 text-white text-xs h-7"
//                       >
//                         Assigned to Teams
//                       </Button>
//                       <Button 
//                         size="sm" 
//                         variant="outline"
//                         onClick={() => toggleAlert(alert.id)}
//                         className="flex items-center gap-1 text-xs h-7"
//                       >
//                         <Eye className="h-3 w-3" />
//                         View Details
//                         {expandedAlert === alert.id ? (
//                           <ChevronUp className="h-3 w-3" />
//                         ) : (
//                           <ChevronDown className="h-3 w-3" />
//                         )}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>

//                 {/* AI Recommendations */}
//                 <div className="mt-3">
//                   <h4 className="font-semibold text-sm mb-2">AI Recommendations</h4>
//                   <div className="space-y-1 text-sm mb-3">
//                     {alert.details.protocols.map((protocol, index) => (
//                       <div key={index} className="flex items-center gap-2">
//                         <div className={`w-4 h-4 border rounded flex items-center justify-center ${
//                           protocol.completed 
//                             ? 'bg-tactical border-tactical' 
//                             : 'border-border'
//                         }`}>
//                           {protocol.completed && (
//                             <div className="w-2 h-2 bg-white rounded-sm" />
//                           )}
//                         </div>
//                         <span>{protocol.text}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Status Bar */}
//                 <div className="bg-muted/50 rounded-lg p-3 -mx-3 -mb-3 mt-3">
//                   <div className="flex items-center gap-2 text-sm mb-1">
//                     <div className="h-2 w-2 rounded-full bg-threat animate-pulse" />
//                     <span className="font-medium">{alert.details.status || "Active"}</span>
//                   </div>
//                   <p className="text-xs text-muted-foreground">
//                     Security team notified • Monitoring in progress
//                   </p>
//                   <div className="flex gap-2 mt-2">
//                     <Button size="sm" variant="outline" className="flex-1 text-xs h-6">
//                       Acknowledge
//                     </Button>
//                     <Button size="sm" variant="outline" className="flex-1 text-xs h-6">
//                       False Alert
//                     </Button>
//                   </div>
//                 </div>

//                 {/* Expanded Live Feed Section */}
//                 {expandedAlert === alert.id && (
//                   <div className="mt-4 pt-4 border-t border-border">
//                     <h4 className="font-semibold text-sm mb-3">Live Camera Feed</h4>
//                     <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
//                       <img
//                         src={mockCameras.find(cam => cam.id === alert.cameraId)?.feed || "/api/placeholder/600/338"}
//                         alt="Live Feed"
//                         className="w-full h-full object-cover"
//                       />
//                       <Badge className="absolute top-2 right-2 bg-threat text-white text-xs">
//                         LIVE
//                       </Badge>
//                       <div className="absolute bottom-2 left-2">
//                         <Badge variant="outline" className="bg-black/50 text-white text-xs border-white/20">
//                           {alert.cameraId}
//                         </Badge>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* 🔥 Live Camera Feeds */}
//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <h2 className="text-lg font-bold text-foreground">Live Camera Feeds</h2>
//           <div className="flex items-center gap-2 text-xs text-muted-foreground">
//             <div className="h-2 w-2 rounded-full bg-tactical animate-pulse" />
//             {mockCameras.length} Cameras Active
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
//           {mockCameras.map((camera) => (
//             <Card 
//               key={camera.id} 
//               className="glass-panel border-border overflow-hidden group cursor-pointer hover:border-threat transition-all"
//             >
//               <div className="relative aspect-video bg-muted">
//                 <img 
//                   src={camera.feed} 
//                   alt={camera.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <Badge 
//                   className={`absolute top-2 right-2 text-[10px] ${
//                     camera.status === 'online' 
//                       ? 'bg-tactical text-white' 
//                       : 'bg-warning text-black'
//                   }`}
//                 >
//                   {camera.status === 'online' ? "LIVE" : "OFFLINE"}
//                 </Badge>
//               </div>
//               <CardContent className="p-2">
//                 <h3 className="font-semibold text-sm text-foreground">{camera.name}</h3>
//                 <p className="text-xs text-muted-foreground">{camera.location}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }














// import { mockAlerts, mockCameras } from "@/lib/mockData";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { useState } from "react";
// import {
//   Eye,
//   AlertTriangle,
//   Flame,
//   Shield,
//   Users,
//   ChevronDown,
//   ChevronUp
// } from "lucide-react"; // ✅ Corrected import

// export default function Dashboard() {
//   const [expandedAlert, setExpandedAlert] = useState<number | null>(null);

//   const alerts = [
//     {
//       id: 1,
//       type: "FIRE BLAST DETECTED",
//       location: "Hospital Wing A",
//       area: "Emergency Department",
//       severity: "critical",
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-004",
//       details: {
//         intensity: "High",
//         status: "Active Emergency",
//         protocols: [
//           { text: "Activate fire suppression system", completed: false },
//           { text: "Initiate evacuation", completed: true },
//           { text: "Contact emergency services", completed: false }
//         ],
//         note: "Patients in critical condition require immediate assistance",
//         aiDetection: "Fire Detection: High Confidence"
//       }
//     },
//     {
//       id: 2,
//       type: "WEAPON DETECTED",
//       location: "Main Entrance",
//       area: "Security Checkpoint",
//       severity: "critical",
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-001",
//       details: {
//         weaponType: "Firearm",
//         confidence: "92%",
//         protocols: [
//           { text: "Lockdown perimeter", completed: true },
//           { text: "Dispatch armed response", completed: false },
//           { text: "Secure vulnerable areas", completed: false }
//         ],
//         note: "Consider extra security personnel",
//         aiDetection: "Weapon Detection: High Confidence"
//       }
//     },
//     {
//       id: 3,
//       type: "MISSING PERSON DETECTED",
//       location: "Children's Ward",
//       area: "Floor 3 - West Wing",
//       severity: "high",
//       image: "/api/placeholder/400/200",
//       cameraId: "cam-003",
//       details: {
//         missingSince: "15:30",
//         lastSeen: "Play Area",
//         protocols: [
//           { text: "Review camera footage", completed: true },
//           { text: "Search nearby areas", completed: false },
//           { text: "Notify security teams", completed: false }
//         ],
//         note: "Child has medical condition - urgent location required",
//         aiDetection: "Person Detection: High Priority",
//         match: "P-4231 (Sarah Johnson)"
//       }
//     }
//   ];

//   const getAlertIcon = (type: string) => {
//     switch (type.toLowerCase()) {
//       case "fire blast detected":
//         return <Flame className="h-4 w-4" />;
//       case "weapon detected":
//         return <Shield className="h-4 w-4" />;
//       case "missing person detected":
//         return <Users className="h-4 w-4" />;
//       default:
//         return <AlertTriangle className="h-4 w-4" />;
//     }
//   };

//   const toggleAlert = (alertId: number) => {
//     setExpandedAlert(expandedAlert === alertId ? null : alertId);
//   };

//   const highlightDetection = (text: string) => {
//     const words = text.split(" ");
//     return words.map((word, index) =>
//       word === "FIRE" || word === "WEAPON" || word === "MISSING" ? (
//         <span key={index} className="text-threat font-bold">{word} </span>
//       ) : (
//         <span key={index}>{word} </span>
//       )
//     );
//   };

//   return (
//     <div className="space-y-4">
//       {/* Page Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-foreground mb-1">Command Dashboard</h1>
//         <p className="text-sm text-muted-foreground">Real-time surveillance and threat monitoring</p>
//       </div>

//       {/* 🚨 Alerts Section */}
//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
//             <AlertTriangle className="h-4 w-4 text-threat" />
//             Active Alerts
//           </h2>
//           <Button variant="outline" size="sm">View All</Button>
//         </div>

//         <div className="space-y-3">
//           {alerts.map((alert) => (
//             <Card key={alert.id} className="glass-panel border-border relative overflow-visible">
//               {/* Camera+Severity container - top-right of card */}
//               <div className="absolute top-3 right-3 flex flex-col items-end gap-2 z-20">
//                 <Badge className={`text-[10px] px-2 ${
//                   alert.severity === 'critical' ? 'bg-threat text-white' : 'bg-warning text-black'
//                 }`}>
//                   {alert.severity.toUpperCase()}
//                 </Badge>
//                 <Badge variant="outline" className="text-[10px] px-2 bg-black/50 text-white border-white/20">
//                   {alert.cameraId}
//                 </Badge>
//               </div>

//               <CardContent className="p-3">
//                 {/* Header Section */}
//                 <div className="bg-threat/10 border-b border-threat/20 -mx-3 -mt-3 px-3 py-2 mb-3">
//                   <div className="flex items-center gap-2 mb-1">
//                     {getAlertIcon(alert.type)}
//                     <h3 className="font-bold text-base">
//                       {highlightDetection(alert.type)}
//                     </h3>
//                   </div>
//                   <Badge className="bg-threat text-white text-xs">
//                     {alert.details.aiDetection}
//                   </Badge>
//                 </div>

//                 {/* Main row: Image (left) + info column (right) */}
//                 <div className="flex items-start gap-3">
//                   {/* Alert Image */}
//                   <div className="flex-shrink-0 w-48 h-28 relative rounded-lg overflow-hidden bg-muted">
//                     <img
//                       src={alert.image}
//                       alt={alert.type}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>

//                   {/* Right Column: put location, quick status, AI recommendations and active emergency here */}
//                   <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-3">
//                     <div className="col-span-1">
//                       {/* Location */}
//                       <div className="mb-2">
//                         <h4 className="font-semibold text-foreground text-sm">{alert.location}</h4>
//                         <p className="text-xs text-muted-foreground">{alert.area}</p>
//                       </div>

//                       {/* Status Details (key/value pairs) */}
//                       <div className="grid grid-cols-1 gap-1 text-xs mb-2">
//                         {Object.entries(alert.details).map(([key, value]) => {
//                           if (['protocols', 'note', 'aiDetection', 'match'].includes(key)) return null;
//                           return (
//                             <div key={key} className="flex justify-between">
//                               <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
//                               <span className="font-semibold">{value}</span>
//                             </div>
//                           );
//                         })}
//                       </div>

//                       {/* Note */}
//                       <div className="mb-2">
//                         <p className="text-xs text-muted-foreground"><strong>Note:</strong> {alert.details.note}</p>
//                       </div>

//                       {/* Action Buttons */}
//                       <div className="flex gap-2">
//                         <Button size="sm" className="bg-threat hover:bg-threat/90 text-white text-xs h-7">Assigned to Teams</Button>
//                         <Button size="sm" variant="outline" onClick={() => toggleAlert(alert.id)} className="flex items-center gap-1 text-xs h-7">
//                           <Eye className="h-3 w-3" />
//                           View Details
//                           {expandedAlert === alert.id ? (
//                             <ChevronUp className="h-3 w-3" />
//                           ) : (
//                             <ChevronDown className="h-3 w-3" />
//                           )}
//                         </Button>
//                       </div>
//                     </div>

//                     {/* Right-side small column reserved for AI Recommendations + Active Emergency */}
//                     <div className="col-span-1">
//                       {/* Active Emergency / Status */}
//                       <div className="mb-2 p-2 bg-muted/20 rounded text-xs">
//                         <div className="flex items-center justify-between">
//                           <div>
//                             <div className="text-xxs text-muted-foreground">Status</div>
//                             <div className="font-semibold">{alert.details.status || 'Active'}</div>
//                           </div>
//                           <div className="text-right text-xs">
//                             <div className="text-muted-foreground text-xxs">Intensity</div>
//                             <div className="font-semibold">{alert.details.intensity || '-'}</div>
//                           </div>
//                         </div>
//                       </div>

//                       {/* AI Recommendations */}
//                       <div className="mb-2">
//                         <h5 className="font-semibold text-sm">AI Recommendations</h5>
//                         <div className="space-y-1 text-sm mt-2">
//                           {alert.details.protocols.map((protocol, index) => (
//                             <div key={index} className="flex items-center gap-2 text-xs">
//                               <div className={`w-4 h-4 border rounded flex items-center justify-center ${
//                                 protocol.completed ? 'bg-tactical border-tactical' : 'border-border'
//                               }`}>
//                                 {protocol.completed && (
//                                   <div className="w-2 h-2 bg-white rounded-sm" />
//                                 )}
//                               </div>
//                               <span className="truncate">{protocol.text}</span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Match Info for Missing Person (if present) */}
//                       {alert.details.match && (
//                         <div className="mb-2 p-2 bg-muted/30 rounded text-xs">
//                           <strong>Match:</strong> {alert.details.match}
//                         </div>
//                       )}
//                     </div>

//                   </div>
//                 </div>

//                 {/* Status Bar */}
//                 <div className="bg-muted/50 rounded-lg p-3 -mx-3 -mb-3 mt-3">
//                   <div className="flex items-center gap-2 text-sm mb-1">
//                     <div className="h-2 w-2 rounded-full bg-threat animate-pulse" />
//                     <span className="font-medium">{alert.details.status || "Active"}</span>
//                   </div>
//                   <p className="text-xs text-muted-foreground">Security team notified • Monitoring in progress</p>
//                   <div className="flex gap-2 mt-2">
//                     <Button size="sm" variant="outline" className="flex-1 text-xs h-6">Acknowledge</Button>
//                     <Button size="sm" variant="outline" className="flex-1 text-xs h-6">False Alert</Button>
//                   </div>
//                 </div>

//                 {/* Expanded Live Feed Section */}
//                 {expandedAlert === alert.id && (
//                   <div className="mt-4 pt-4 border-t border-border">
//                     <h4 className="font-semibold text-sm mb-3">Live Camera Feed</h4>
//                     <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
//                       <img
//                         src={mockCameras.find(cam => cam.id === alert.cameraId)?.feed || "/api/placeholder/600/338"}
//                         alt="Live Feed"
//                         className="w-full h-full object-cover"
//                       />
//                       <Badge className="absolute top-2 right-2 bg-threat text-white text-xs">LIVE</Badge>
//                       <div className="absolute bottom-2 left-2">
//                         <Badge variant="outline" className="bg-black/50 text-white text-xs border-white/20">{alert.cameraId}</Badge>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* 🔥 Live Camera Feeds */}
//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <h2 className="text-lg font-bold text-foreground">Live Camera Feeds</h2>
//           <div className="flex items-center gap-2 text-xs text-muted-foreground">
//             <div className="h-2 w-2 rounded-full bg-tactical animate-pulse" />
//             {mockCameras.length} Cameras Active
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
//           {mockCameras.map((camera) => (
//             <Card
//               key={camera.id}
//               className="glass-panel border-border overflow-hidden group cursor-pointer hover:border-threat transition-all"
//             >
//               <div className="relative aspect-video bg-muted">
//                 <img
//                   src={camera.feed}
//                   alt={camera.name}
//                   className="w-full h-full object-cover"
//                 />
//                 <Badge
//                   className={`absolute top-2 right-2 text-[10px] ${
//                     camera.status === 'online' ? 'bg-tactical text-white' : 'bg-warning text-black'
//                   }`}
//                 >
//                   {camera.status === 'online' ? "LIVE" : "OFFLINE"}
//                 </Badge>
//               </div>
//               <CardContent className="p-2">
//                 <h3 className="font-semibold text-sm text-foreground">{camera.name}</h3>
//                 <p className="text-xs text-muted-foreground">{camera.location}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }









import { mockAlerts, mockCameras } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import {
  Eye,
  AlertTriangle,
  Flame,
  Shield,
  Users,
  ChevronDown,
  ChevronUp
} from "lucide-react"; // ✅ Corrected import

export default function Dashboard() {
  const [expandedAlert, setExpandedAlert] = useState<number | null>(null);

  const alerts = [
    {
      id: 1,
      type: "FIRE BLAST DETECTED",
      location: "Hospital Wing A",
      area: "Emergency Department",
      severity: "critical",
      image: "/api/placeholder/400/200",
      cameraId: "cam-004",
      details: {
        intensity: "High",
        status: "Active Emergency",
        protocols: [
          { text: "Activate fire suppression system", completed: false },
          { text: "Initiate evacuation", completed: true },
          { text: "Contact emergency services", completed: false }
        ],
        note: "Patients in critical condition require immediate assistance",
        aiDetection: "Fire Detection: High Confidence"
      }
    },
    {
      id: 2,
      type: "WEAPON DETECTED",
      location: "Main Entrance",
      area: "Security Checkpoint",
      severity: "critical",
      image: "/api/placeholder/400/200",
      cameraId: "cam-001",
      details: {
        weaponType: "Firearm",
        confidence: "92%",
        protocols: [
          { text: "Lockdown perimeter", completed: true },
          { text: "Dispatch armed response", completed: false },
          { text: "Secure vulnerable areas", completed: false }
        ],
        note: "Consider extra security personnel",
        aiDetection: "Weapon Detection: High Confidence"
      }
    },
    {
      id: 3,
      type: "MISSING PERSON DETECTED",
      location: "Children's Ward",
      area: "Floor 3 - West Wing",
      severity: "high",
      image: "/api/placeholder/400/200",
      cameraId: "cam-003",
      details: {
        missingSince: "15:30",
        lastSeen: "Play Area",
        protocols: [
          { text: "Review camera footage", completed: true },
          { text: "Search nearby areas", completed: false },
          { text: "Notify security teams", completed: false }
        ],
        note: "Child has medical condition - urgent location required",
        aiDetection: "Person Detection: High Priority",
        match: "P-4231 (Sarah Johnson)"
      }
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "fire blast detected":
        return <Flame className="h-4 w-4" />;
      case "weapon detected":
        return <Shield className="h-4 w-4" />;
      case "missing person detected":
        return <Users className="h-4 w-4" />;
      default:
        return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const toggleAlert = (alertId: number) => {
    setExpandedAlert(expandedAlert === alertId ? null : alertId);
  };

  const highlightDetection = (text: string) => {
    const words = text.split(" ");
    return words.map((word, index) =>
      word === "FIRE" || word === "WEAPON" || word === "MISSING" ? (
        <span key={index} className="text-threat font-bold">{word} </span>
      ) : (
        <span key={index}>{word} </span>
      )
    );
  };

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Command Dashboard</h1>
        <p className="text-sm text-muted-foreground">Real-time surveillance and threat monitoring</p>
      </div>

      {/* 🚨 Alerts Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-threat" />
            Active Alerts
          </h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <Card key={alert.id} className="glass-panel border-border relative overflow-visible">
              {/* Camera+Severity container - top-right of card */}
              <div className="absolute top-3 right-3 flex flex-col items-end gap-2 z-20">
                <Badge className={`text-[10px] px-2 ${
                  alert.severity === 'critical' ? 'bg-threat text-white' : 'bg-warning text-black'
                }`}>
                  {alert.severity.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="text-[10px] px-2 bg-black/50 text-white border-white/20">
                  {alert.cameraId}
                </Badge>
              </div>

              <CardContent className="p-3">
                {/* Header Section */}
                <div className="bg-threat/10 border-b border-threat/20 -mx-3 -mt-3 px-3 py-2 mb-3">
                  <div className="flex items-center gap-2 mb-1">
                    {getAlertIcon(alert.type)}
                    <h3 className="font-bold text-base">
                      {highlightDetection(alert.type)}
                    </h3>
                  </div>
                  <Badge className="bg-threat text-white text-xs">
                    {alert.details.aiDetection}
                  </Badge>
                </div>

                {/* Main row: Image (left) + info column (right) */}
                <div className="flex items-start gap-3">
                  {/* Alert Image */}
                  <div className="flex-shrink-0 w-48 h-28 relative rounded-lg overflow-hidden bg-muted">
                    <img
                      src={alert.image}
                      alt={alert.type}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right Column: put location, quick status, AI recommendations and active emergency here */}
                  <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="col-span-1">
                      {/* Location */}
                      <div className="mb-2">
                        <h4 className="font-semibold text-foreground text-sm">{alert.location}</h4>
                        <p className="text-xs text-muted-foreground">{alert.area}</p>
                      </div>

                      {/* Status Details (key/value pairs) */}
                      <div className="grid grid-cols-1 gap-1 text-xs mb-2">
                        {Object.entries(alert.details).map(([key, value]) => {
                          if (['protocols', 'note', 'aiDetection', 'match'].includes(key)) return null;
                          return (
                            <div key={key} className="flex justify-between">
                              <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
                              <span className="font-semibold">{value}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Note */}
                      <div className="mb-2">
                        <p className="text-xs text-muted-foreground"><strong>Note:</strong> {alert.details.note}</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-threat hover:bg-threat/90 text-white text-xs h-7">Assigned to Teams</Button>
                        <Button size="sm" variant="outline" onClick={() => toggleAlert(alert.id)} className="flex items-center gap-1 text-xs h-7">
                          <Eye className="h-3 w-3" />
                          View Details
                          {expandedAlert === alert.id ? (
                            <ChevronUp className="h-3 w-3" />
                          ) : (
                            <ChevronDown className="h-3 w-3" />
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* Right-side small column reserved for AI Recommendations + Active Emergency */}
                    <div className="col-span-1">
                      {/* Active Emergency / Status */}
                      <div className="mb-2 p-2 bg-muted/20 rounded text-xs">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xxs text-muted-foreground">Status</div>
                            <div className="font-semibold">{alert.details.status || 'Active'}</div>
                          </div>
                          <div className="text-right text-xs">
                            <div className="text-muted-foreground text-xxs">Intensity</div>
                            <div className="font-semibold">{alert.details.intensity || '-'}</div>
                          </div>
                        </div>
                      </div>

                      {/* AI Recommendations */}
                      <div className="mb-2">
                        <h5 className="font-semibold text-sm">AI Recommendations</h5>
                        <div className="space-y-1 text-sm mt-2">
                          {alert.details.protocols.map((protocol, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs">
                              <div className={`w-4 h-4 border rounded flex items-center justify-center ${
                                protocol.completed ? 'bg-tactical border-tactical' : 'border-border'
                              }`}>
                                {protocol.completed && (
                                  <div className="w-2 h-2 bg-white rounded-sm" />
                                )}
                              </div>
                              <span className="truncate">{protocol.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Match Info for Missing Person (if present) */}
                      {alert.details.match && (
                        <div className="mb-2 p-2 bg-muted/30 rounded text-xs">
                          <strong>Match:</strong> {alert.details.match}
                        </div>
                      )}
                    </div>

                  </div>
                </div>

                {/* Status Bar */}
                <div className="bg-muted/50 rounded-lg p-3 -mx-3 -mb-3 mt-3">
                  <div className="flex items-center gap-2 text-sm mb-1">
                    <div className="h-2 w-2 rounded-full bg-threat animate-pulse" />
                    <span className="font-medium">{alert.details.status || "Active"}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Security team notified • Monitoring in progress</p>
                  <div className="flex gap-2 mt-2 justify-end">
  <Button size="sm" variant="outline" className="text-xs h-6">Acknowledge</Button>
  <Button size="sm" variant="outline" className="text-xs h-6">False Alert</Button>
</div>
                </div>

                {/* Expanded Live Feed Section */}
                {expandedAlert === alert.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <h4 className="font-semibold text-sm mb-3">Live Camera Feed</h4>
                    <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
                      <img
                        src={mockCameras.find(cam => cam.id === alert.cameraId)?.feed || "/api/placeholder/600/338"}
                        alt="Live Feed"
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-2 right-2 bg-threat text-white text-xs">LIVE</Badge>
                      <div className="absolute bottom-2 left-2">
                        <Badge variant="outline" className="bg-black/50 text-white text-xs border-white/20">{alert.cameraId}</Badge>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* 🔥 Live Camera Feeds */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-foreground">Live Camera Feeds</h2>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-tactical animate-pulse" />
            {mockCameras.length} Cameras Active
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {mockCameras.map((camera) => (
            <Card
              key={camera.id}
              className="glass-panel border-border overflow-hidden group cursor-pointer hover:border-threat transition-all"
            >
              <div className="relative aspect-video bg-muted">
                <img
                  src={camera.feed}
                  alt={camera.name}
                  className="w-full h-full object-cover"
                />
                <Badge
                  className={`absolute top-2 right-2 text-[10px] ${
                    camera.status === 'online' ? 'bg-tactical text-white' : 'bg-warning text-black'
                  }`}
                >
                  {camera.status === 'online' ? "LIVE" : "OFFLINE"}
                </Badge>
              </div>
              <CardContent className="p-2">
                <h3 className="font-semibold text-sm text-foreground">{camera.name}</h3>
                <p className="text-xs text-muted-foreground">{camera.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
