import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Chrome,
  Play,
  Pause,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Camera,
  Link as LinkIcon,
  FileText,
  AlertCircle,
  Settings,
  Zap,
  Activity,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type SyncStatus = "idle" | "running" | "paused" | "completed" | "error";
type SessionStatus = "disconnected" | "connected" | "checking";

interface SyncLog {
  id: number;
  timestamp: Date;
  action: string;
  status: "success" | "error" | "info";
  details: string;
  screenshot?: string;
}

export default function ShipStationAutoImport() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>("disconnected");
  const [autoSyncInterval, setAutoSyncInterval] = useState("30");
  const [recordsImported, setRecordsImported] = useState(0);
  const [screenshotsCaptured, setScreenshotsCaptured] = useState(0);
  const [linksClicked, setLinksClicked] = useState(0);
  
  const [syncLogs, setSyncLogs] = useState<SyncLog[]>([
    {
      id: 1,
      timestamp: new Date(Date.now() - 120000),
      action: "Session Check",
      status: "success",
      details: "ShipStation session verified",
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 60000),
      action: "Data Extraction",
      status: "success",
      details: "Extracted 15 orders from ShipStation",
    },
    {
      id: 3,
      timestamp: new Date(Date.now() - 30000),
      action: "Screenshot Capture",
      status: "success",
      details: "Captured 15 order detail screenshots",
      screenshot: "/api/screenshots/order-12345.png",
    },
  ]);

  const handleCheckSession = async () => {
    setSessionStatus("checking");
    toast.info("Checking ShipStation session...");
    
    // Simulate session check
    setTimeout(() => {
      setSessionStatus("connected");
      toast.success("ShipStation session active!");
      addLog("Session Check", "success", "ShipStation session verified and active");
    }, 2000);
  };

  const handleStartSync = () => {
    if (sessionStatus !== "connected") {
      toast.error("Please connect to ShipStation first");
      return;
    }

    setSyncStatus("running");
    toast.success("Auto-import started");
    addLog("Sync Started", "info", "Automated import process initiated");

    // Simulate sync process
    simulateSyncProcess();
  };

  const handlePauseSync = () => {
    setSyncStatus("paused");
    toast.info("Auto-import paused");
    addLog("Sync Paused", "info", "Automated import process paused");
  };

  const handleStopSync = () => {
    setSyncStatus("idle");
    toast.info("Auto-import stopped");
    addLog("Sync Stopped", "info", "Automated import process stopped");
  };

  const simulateSyncProcess = () => {
    let step = 0;
    const steps = [
      { action: "Navigate to Orders", delay: 2000 },
      { action: "Click Order Details Link", delay: 1500 },
      { action: "Capture Order Screenshot", delay: 1000 },
      { action: "Extract Order Data", delay: 1500 },
      { action: "Map Fields to Case", delay: 1000 },
      { action: "Create Case Record", delay: 1500 },
    ];

    const runStep = () => {
      if (step >= steps.length) {
        setRecordsImported((prev) => prev + 1);
        setSyncStatus("completed");
        toast.success("Sync completed successfully!");
        addLog("Sync Completed", "success", `Imported ${recordsImported + 1} records with screenshots`);
        return;
      }

      const currentStep = steps[step];
      addLog(currentStep.action, "info", `Processing: ${currentStep.action}`);

      if (currentStep.action.includes("Click")) {
        setLinksClicked((prev) => prev + 1);
      }
      if (currentStep.action.includes("Screenshot")) {
        setScreenshotsCaptured((prev) => prev + 1);
      }

      step++;
      setTimeout(runStep, currentStep.delay);
    };

    runStep();
  };

  const addLog = (action: string, status: "success" | "error" | "info", details: string, screenshot?: string) => {
    const newLog: SyncLog = {
      id: Date.now(),
      timestamp: new Date(),
      action,
      status,
      details,
      screenshot,
    };
    setSyncLogs((prev) => [newLog, ...prev].slice(0, 50)); // Keep last 50 logs
  };

  const getStatusBadge = (status: SyncStatus) => {
    const config = {
      idle: { variant: "secondary" as const, icon: Clock, label: "Idle" },
      running: { variant: "default" as const, icon: Activity, label: "Running" },
      paused: { variant: "secondary" as const, icon: Pause, label: "Paused" },
      completed: { variant: "default" as const, icon: CheckCircle2, label: "Completed" },
      error: { variant: "destructive" as const, icon: XCircle, label: "Error" },
    };

    const { variant, icon: Icon, label } = config[status];

    return (
      <Badge variant={variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {label}
      </Badge>
    );
  };

  const getSessionBadge = (status: SessionStatus) => {
    const config = {
      disconnected: { variant: "destructive" as const, label: "Disconnected" },
      connected: { variant: "default" as const, label: "Connected" },
      checking: { variant: "secondary" as const, label: "Checking..." },
    };

    const { variant, label } = config[status];

    return <Badge variant={variant}>{label}</Badge>;
  };

  return (
    <div className="container mx-auto py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Chrome className="h-8 w-8" />
            ShipStation AI Auto-Import
          </h1>
          <p className="text-muted-foreground mt-1">
            Automated browser-based case import with screenshot capture
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCheckSession} disabled={sessionStatus === "checking"}>
            <RefreshCw className={`h-4 w-4 mr-2 ${sessionStatus === "checking" ? "animate-spin" : ""}`} />
            Check Session
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Session Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              {getSessionBadge(sessionStatus)}
              <Chrome className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Records Imported</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{recordsImported}</span>
              <Download className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Screenshots Captured</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{screenshotsCaptured}</span>
              <Camera className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Links Clicked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{linksClicked}</span>
              <LinkIcon className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Control Panel */}
        <div className="col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Control Panel
              </CardTitle>
              <CardDescription>Manage automation settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Sync Status</label>
                <div>{getStatusBadge(syncStatus)}</div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Auto-Sync Interval</label>
                <Select value={autoSyncInterval} onValueChange={setAutoSyncInterval}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">Every 15 minutes</SelectItem>
                    <SelectItem value="30">Every 30 minutes</SelectItem>
                    <SelectItem value="60">Every hour</SelectItem>
                    <SelectItem value="120">Every 2 hours</SelectItem>
                    <SelectItem value="manual">Manual only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Actions</label>
                <div className="flex flex-col gap-2">
                  {syncStatus === "idle" || syncStatus === "completed" ? (
                    <Button onClick={handleStartSync} className="w-full">
                      <Play className="h-4 w-4 mr-2" />
                      Start Auto-Import
                    </Button>
                  ) : syncStatus === "running" ? (
                    <>
                      <Button onClick={handlePauseSync} variant="secondary" className="w-full">
                        <Pause className="h-4 w-4 mr-2" />
                        Pause
                      </Button>
                      <Button onClick={handleStopSync} variant="destructive" className="w-full">
                        <XCircle className="h-4 w-4 mr-2" />
                        Stop
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button onClick={handleStartSync} className="w-full">
                        <Play className="h-4 w-4 mr-2" />
                        Resume
                      </Button>
                      <Button onClick={handleStopSync} variant="destructive" className="w-full">
                        <XCircle className="h-4 w-4 mr-2" />
                        Stop
                      </Button>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t space-y-2">
                <h4 className="text-sm font-medium">Automation Features</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Auto-login detection
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Hyperlink navigation
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Screenshot capture
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    AI data extraction
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Smart field mapping
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Auto-case creation
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Log */}
        <div className="col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Activity Log
              </CardTitle>
              <CardDescription>Real-time automation activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {syncLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="mt-1">
                      {log.status === "success" && (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      )}
                      {log.status === "error" && (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                      {log.status === "info" && (
                        <AlertCircle className="h-5 w-5 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{log.action}</span>
                        <span className="text-xs text-muted-foreground">
                          {log.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{log.details}</p>
                      {log.screenshot && (
                        <div className="flex items-center gap-2 text-xs text-primary">
                          <Camera className="h-3 w-3" />
                          Screenshot attached
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* How It Works */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            How It Works
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-6 gap-4">
            {[
              { step: 1, title: "Session Check", desc: "Verify ShipStation login", icon: Chrome },
              { step: 2, title: "Navigate", desc: "Browse to orders page", icon: LinkIcon },
              { step: 3, title: "Click Links", desc: "Open order details", icon: LinkIcon },
              { step: 4, title: "Screenshot", desc: "Capture visual proof", icon: Camera },
              { step: 5, title: "Extract Data", desc: "AI reads order info", icon: FileText },
              { step: 6, title: "Create Case", desc: "Auto-import to system", icon: CheckCircle2 },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-xs font-medium">{item.title}</div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
