// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Switch } from "@/components/ui/switch";
// import { Users, Camera, Shield, Database, Upload } from "lucide-react";

// export default function Settings() {
//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-foreground mb-2">System Settings</h1>
//         <p className="text-muted-foreground">Configure system parameters and preferences</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* User Management */}
//         <Card className="glass-panel border-border">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Users className="h-5 w-5 text-threat" />
//               User Management
//             </CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <div className="space-y-2">
//               <Label>Add New User</Label>
//               <Input placeholder="Email address" className="glass-panel border-border" />
//             </div>
//             <div className="space-y-2">
//               <Label>Role</Label>
//               <Input placeholder="Commander / Analyst / Officer" className="glass-panel border-border" />
//             </div>
//             <Button className="w-full bg-threat hover:bg-threat/90">Add User</Button>
//           </CardContent>
//         </Card>

//         {/* Camera Management */}
//         <Card className="glass-panel border-border">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Camera className="h-5 w-5 text-tactical" />
//               Camera Management
//             </CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <div className="space-y-2">
//               <Label>Camera Name</Label>
//               <Input placeholder="e.g., North Gate 01" className="glass-panel border-border" />
//             </div>
//             <div className="space-y-2">
//               <Label>RTSP URL</Label>
//               <Input placeholder="rtsp://..." className="glass-panel border-border" />
//             </div>
//             <Button className="w-full bg-tactical hover:bg-tactical/90">Add Camera</Button>
//           </CardContent>
//         </Card>

//         {/* Watchlist Management */}
//         <Card className="glass-panel border-border">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Shield className="h-5 w-5 text-warning" />
//               Watchlist Management
//             </CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <div className="space-y-2">
//               <Label>Upload Wanted/Missing List</Label>
//               <div className="glass-panel border-border border-dashed rounded-lg p-6 text-center">
//                 <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
//                 <p className="text-sm text-muted-foreground">
//                   Drop CSV file or click to browse
//                 </p>
//               </div>
//             </div>
//             <Button className="w-full bg-warning hover:bg-warning/90 text-black">Upload List</Button>
//           </CardContent>
//         </Card>

//         {/* System Configuration */}
//         <Card className="glass-panel border-border">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Database className="h-5 w-5 text-foreground" />
//               System Configuration
//             </CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <div className="flex items-center justify-between">
//               <Label>Automatic Evidence Archival</Label>
//               <Switch />
//             </div>
//             <div className="flex items-center justify-between">
//               <Label>Real-time Alerts</Label>
//               <Switch defaultChecked />
//             </div>
//             <div className="flex items-center justify-between">
//               <Label>Audio Notifications</Label>
//               <Switch />
//             </div>
//             <div className="space-y-2">
//               <Label>Retention Period (days)</Label>
//               <Input type="number" defaultValue="90" className="glass-panel border-border" />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }







import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Camera, Shield, Database, Upload, Video, Wifi, Smartphone } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">System Settings</h1>
        <p className="text-muted-foreground">Configure system parameters and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Camera Management */}
        <Card className="glass-panel border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5 text-tactical" />
              CCTV Camera Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Camera Name</Label>
              <Input placeholder="e.g., North Gate 01" className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>RTSP URL</Label>
              <Input placeholder="rtsp://..." className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input placeholder="Building, Floor, Area" className="glass-panel border-border" />
            </div>
            <Button className="w-full bg-tactical hover:bg-tactical/90">Add CCTV Camera</Button>
          </CardContent>
        </Card>

        {/* Drone Management */}
        <Card className="glass-panel border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-5 w-5 text-blue-500" />
              Drone Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Drone ID</Label>
              <Input placeholder="e.g., DRONE-001" className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Model</Label>
              <Input placeholder="e.g., DJI Matrice 300" className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Stream URL</Label>
              <Input placeholder="udp://..." className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Operational Range (km)</Label>
              <Input type="number" placeholder="7" className="glass-panel border-border" />
            </div>
            <Button className="w-full bg-blue-500 hover:bg-blue-600">Add Drone</Button>
          </CardContent>
        </Card>

        {/* Bodycam Management */}
        <Card className="glass-panel border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-green-500" />
              Bodycam Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Bodycam ID</Label>
              <Input placeholder="e.g., BODYCAM-001" className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Assigned Officer</Label>
              <Input placeholder="Officer Name" className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Stream URL</Label>
              <Input placeholder="rtsp://..." className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Battery Level Alert (%)</Label>
              <Input type="number" placeholder="20" className="glass-panel border-border" />
            </div>
            <Button className="w-full bg-green-500 hover:bg-green-600">Add Bodycam</Button>
          </CardContent>
        </Card>

        {/* Watchlist Management */}
        <Card className="glass-panel border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-warning" />
              Watchlist Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Upload Wanted/Missing List</Label>
              <div className="glass-panel border-border border-dashed rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Drop CSV file or click to browse
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <Label>List Type</Label>
              <Input placeholder="Wanted / Missing / VIP" className="glass-panel border-border" />
            </div>
            <Button className="w-full bg-warning hover:bg-warning/90 text-black">Upload List</Button>
          </CardContent>
        </Card>

        {/* System Configuration */}
        <Card className="glass-panel border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-foreground" />
              System Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Automatic Evidence Archival</Label>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <Label>Real-time Alerts</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label>Audio Notifications</Label>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <Label>Drone Auto-deployment</Label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label>Bodycam Live Monitoring</Label>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2">
              <Label>Retention Period (days)</Label>
              <Input type="number" defaultValue="90" className="glass-panel border-border" />
            </div>
            <div className="space-y-2">
              <Label>Auto Backup Interval (hours)</Label>
              <Input type="number" defaultValue="24" className="glass-panel border-border" />
            </div>
          </CardContent>
        </Card>

        {/* Device Status Overview */}
        <Card className="glass-panel border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="h-5 w-5 text-purple-500" />
              Device Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-xs text-blue-600">CCTV Cameras</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">5</div>
                <div className="text-xs text-green-600">Drones Online</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">8</div>
                <div className="text-xs text-purple-600">Bodycams Active</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">2</div>
                <div className="text-xs text-orange-600">Devices Offline</div>
              </div>
            </div>
            <Button variant="outline" className="w-full">View All Devices</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}