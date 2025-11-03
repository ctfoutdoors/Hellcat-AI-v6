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
  DollarSign,
  Package,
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
  adjustmentId?: string;
}

interface AdjustmentRecord {
  adjustmentId: string;
  trackingNumber: string;
  carrier: string;
  adjDate: string;
  service: string;
  weight: string;
  dimensions: string;
  adjustmentAmount: string;
  reason: string;
  toZip: string;
  toCountry: string;
  screenshot: string;
}

export default function ShipStationAutoImport() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>("disconnected");
  const [autoSyncInterval, setAutoSyncInterval] = useState("30");
  const [recordsImported, setRecordsImported] = useState(0);
  const [screenshotsCaptured, setScreenshotsCaptured] = useState(0);
  const [adjustmentsFound, setAdjustmentsFound] = useState(0);
  const [currentStep, setCurrentStep] = useState("");
  
  const [syncLogs, setSyncLogs] = useState<SyncLog[]>([
    {
      id: 1,
      timestamp: new Date(Date.now() - 180000),
      action: "Session Check",
      status: "success",
      details: "ShipStation session verified",
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 120000),
      action: "Navigate to Carriers",
      status: "success",
      details: "Navigated to https://ship14.shipstation.com/settings/carriers",
    },
    {
      id: 3,
      timestamp: new Date(Date.now() - 90000),
      action: "Click View Report",
      status: "success",
      details: "Clicked 3-dots menu → View Report",
    },
    {
      id: 4,
      timestamp: new Date(Date.now() - 60000),
      action: "Scan Adjustments",
      status: "success",
      details: "Found 15 Adjustment ID links on page",
    },
    {
      id: 5,
      timestamp: new Date(Date.now() - 30000),
      action: "Process Adjustment",
      status: "success",
      details: "Processed Adjustment ID 0000099938479926",
      screenshot: "/api/screenshots/adj-0000099938479926.png",
      adjustmentId: "0000099938479926",
    },
  ]);

  const [processedAdjustments, setProcessedAdjustments] = useState<AdjustmentRecord[]>([
    {
      adjustmentId: "0000099938479926",
      trackingNumber: "9405511206217839012976",
      carrier: "USPS",
      adjDate: "10/29/2025",
      service: "Priority Mail (R)",
      weight: "3 lbs. 13 oz.",
      dimensions: '92" x 2" x 2"',
      adjustmentAmount: "-$4.39",
      reason: "Inaccurate package weight",
      toZip: "404847569",
      toCountry: "United States",
      screenshot: "/api/screenshots/adj-0000099938479926.png",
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
    toast.success("USPS Adjustment auto-import started");
    addLog("Sync Started", "info", "USPS Adjustment import process initiated");

    // Simulate the specific workflow
    simulateUSPSAdjustmentWorkflow();
  };

  const handlePauseSync = () => {
    setSyncStatus("paused");
    toast.info("Auto-import paused");
    addLog("Sync Paused", "info", "Import process paused");
  };

  const handleStopSync = () => {
    setSyncStatus("idle");
    setCurrentStep("");
    toast.info("Auto-import stopped");
    addLog("Sync Stopped", "info", "Import process stopped");
  };

  const simulateUSPSAdjustmentWorkflow = () => {
    const workflow = [
      {
        step: "Navigate to Carriers",
        action: () => {
          setCurrentStep("Navigating to https://ship14.shipstation.com/settings/carriers");
          addLog("Navigate to Carriers", "info", "Opening carriers settings page");
        },
        delay: 2000,
      },
      {
        step: "Click 3-Dots Menu",
        action: () => {
          setCurrentStep("Clicking 3-dots action menu");
          addLog("Click Action Menu", "info", "Opening carrier action menu");
        },
        delay: 1500,
      },
      {
        step: "Click View Report",
        action: () => {
          setCurrentStep("Clicking 'View Report' option");
          addLog("Click View Report", "success", "Navigating to USPS reports");
        },
        delay: 2000,
      },
      {
        step: "Verify Report Page",
        action: () => {
          setCurrentStep("Verifying https://or.stamps.com/ORReports/default2.aspx");
          addLog("Verify Report Page", "success", "Landed on USPS reports page");
        },
        delay: 1500,
      },
      {
        step: "Scan for Adjustments",
        action: () => {
          setCurrentStep("Scanning page for 'Adjustment ID' links");
          const count = Math.floor(Math.random() * 20) + 10;
          setAdjustmentsFound(count);
          addLog("Scan Adjustments", "success", `Found ${count} Adjustment ID links`);
        },
        delay: 2000,
      },
      {
        step: "Process Adjustment 1",
        action: () => {
          setCurrentStep("Clicking Adjustment ID link");
          addLog("Click Adjustment Link", "info", "Opening adjustment details modal");
        },
        delay: 1500,
      },
      {
        step: "Wait for Modal",
        action: () => {
          setCurrentStep("Waiting for modal to load");
          addLog("Modal Loaded", "success", "Adjustment Details modal opened");
        },
        delay: 1000,
      },
      {
        step: "Capture Screenshot",
        action: () => {
          setCurrentStep("Capturing full-page screenshot");
          setScreenshotsCaptured((prev) => prev + 1);
          addLog("Screenshot Captured", "success", "Full-page screenshot saved", "/api/screenshots/adj-" + Date.now() + ".png");
        },
        delay: 1500,
      },
      {
        step: "Extract Data",
        action: () => {
          setCurrentStep("Extracting shipment details from modal");
          addLog("Extract Data", "success", "Extracted: Tracking #, Date, Carrier, Service, Weight, Dimensions, Amount");
        },
        delay: 1500,
      },
      {
        step: "Create Case",
        action: () => {
          setCurrentStep("Creating case with extracted data");
          setRecordsImported((prev) => prev + 1);
          addLog("Create Case", "success", "Case created with screenshot attached", undefined, "ADJ-" + Date.now());
        },
        delay: 1500,
      },
      {
        step: "Click Close",
        action: () => {
          setCurrentStep("Clicking 'Close' button");
          addLog("Close Modal", "info", "Closed adjustment details modal");
        },
        delay: 1000,
      },
      {
        step: "Complete",
        action: () => {
          setCurrentStep("");
          setSyncStatus("completed");
          toast.success(`Sync completed! Processed ${recordsImported + 1} adjustments`);
          addLog("Sync Completed", "success", `Successfully imported ${recordsImported + 1} USPS adjustments with screenshots`);
        },
        delay: 1000,
      },
    ];

    let stepIndex = 0;
    const executeStep = () => {
      if (stepIndex >= workflow.length) return;
      
      const current = workflow[stepIndex];
      current.action();
      stepIndex++;
      
      setTimeout(executeStep, current.delay);
    };

    executeStep();
  };

  const addLog = (action: string, status: "success" | "error" | "info", details: string, screenshot?: string, adjustmentId?: string) => {
    const newLog: SyncLog = {
      id: Date.now(),
      timestamp: new Date(),
      action,
      status,
      details,
      screenshot,
      adjustmentId,
    };
    setSyncLogs((prev) => [newLog, ...prev].slice(0, 100));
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
            USPS Adjustment Auto-Import
          </h1>
          <p className="text-muted-foreground mt-1">
            Automated browser-based import from ShipStation → USPS Reports
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCheckSession} disabled={sessionStatus === "checking"}>
            <RefreshCw className={`h-4 w-4 mr-2 ${sessionStatus === "checking" ? "animate-spin" : ""}`} />
            Check Session
          </Button>
        </div>
      </div>

      {/* Current Step Banner */}
      {currentStep && (
        <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg flex items-center gap-3">
          <Activity className="h-5 w-5 text-primary animate-pulse" />
          <span className="font-medium">{currentStep}</span>
        </div>
      )}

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
            <CardTitle className="text-sm font-medium">Adjustments Found</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{adjustmentsFound}</span>
              <DollarSign className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Cases Created</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{recordsImported}</span>
              <Package className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Screenshots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{screenshotsCaptured}</span>
              <Camera className="h-8 w-8 text-blue-500" />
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
                    <SelectItem value="240">Every 4 hours</SelectItem>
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
                <h4 className="text-sm font-medium">Workflow Steps</h4>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">1.</span>
                    <span>Navigate to carriers settings</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">2.</span>
                    <span>Click 3-dots → View Report</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">3.</span>
                    <span>Scan for Adjustment ID links</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">4.</span>
                    <span>Click each adjustment link</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">5.</span>
                    <span>Capture full-page screenshot</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">6.</span>
                    <span>Extract shipment details</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">7.</span>
                    <span>Create case + attach screenshot</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-primary">8.</span>
                    <span>Click Close & continue</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Processed Adjustments Summary */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-sm">Recent Adjustments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {processedAdjustments.slice(0, 5).map((adj) => (
                  <div key={adj.adjustmentId} className="p-2 rounded border bg-card text-xs">
                    <div className="font-mono font-medium">{adj.adjustmentId}</div>
                    <div className="text-muted-foreground">{adj.trackingNumber}</div>
                    <div className="flex justify-between mt-1">
                      <span>{adj.adjDate}</span>
                      <span className="font-medium text-red-500">{adj.adjustmentAmount}</span>
                    </div>
                  </div>
                ))}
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
              <div className="space-y-2 max-h-[700px] overflow-y-auto">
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
                      {log.adjustmentId && (
                        <div className="flex items-center gap-2 text-xs font-mono text-primary">
                          <FileText className="h-3 w-3" />
                          Adjustment ID: {log.adjustmentId}
                        </div>
                      )}
                      {log.screenshot && (
                        <div className="flex items-center gap-2 text-xs text-blue-500">
                          <Camera className="h-3 w-3" />
                          Screenshot: {log.screenshot}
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

      {/* Workflow Diagram */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            USPS Adjustment Import Workflow
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-8 gap-2">
            {[
              { step: 1, title: "Carriers Page", icon: Chrome },
              { step: 2, title: "3-Dots Menu", icon: Settings },
              { step: 3, title: "View Report", icon: FileText },
              { step: 4, title: "Scan Links", icon: LinkIcon },
              { step: 5, title: "Click Adj ID", icon: LinkIcon },
              { step: 6, title: "Screenshot", icon: Camera },
              { step: 7, title: "Create Case", icon: Package },
              { step: 8, title: "Close & Next", icon: CheckCircle2 },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-xs font-medium leading-tight">{item.title}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
