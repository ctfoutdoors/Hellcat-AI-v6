import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Plus } from "lucide-react";

export default function PurchaseOrders() {
  const pos = [
    { poNumber: "PO-2025-001", vendor: "Uline", date: "2025-01-15", status: "Pending", amount: "$2,450.00" },
    { poNumber: "PO-2025-002", vendor: "Grainger", date: "2025-01-18", status: "Shipped", amount: "$1,875.50" },
    { poNumber: "PO-2025-003", vendor: "Staples", date: "2025-01-20", status: "Received", amount: "$892.25" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Purchase Orders</h1>
          <p className="text-muted-foreground mt-2">Manage vendor purchase orders</p>
        </div>
        <Button><Plus className="mr-2 h-4 w-4" />New PO</Button>
      </div>
      <div className="grid gap-4">
        {pos.map((po) => (
          <Card key={po.poNumber} className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5" />
                  <div>
                    <div>{po.poNumber}</div>
                    <div className="text-sm text-muted-foreground font-normal">{po.vendor}</div>
                  </div>
                </div>
                <Badge variant={po.status === "Received" ? "default" : "secondary"}>{po.status}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm">
                <div>
                  <span className="text-muted-foreground">Date:</span> {po.date}
                </div>
                <div className="font-bold">{po.amount}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
