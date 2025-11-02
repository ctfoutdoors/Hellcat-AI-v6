import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, Search, AlertTriangle } from "lucide-react";

export default function Inventory() {
  const items = [
    { sku: "BOX-12X12X12", name: "Shipping Box 12x12x12", qty: 450, min: 200, location: "Warehouse A" },
    { sku: "TAPE-2IN-CLR", name: "Packing Tape 2in Clear", qty: 85, min: 100, location: "Warehouse A" },
    { sku: "BUBBLE-12X100", name: "Bubble Wrap 12x100ft", qty: 45, min: 50, location: "Warehouse B" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Stock Levels</h1>
          <p className="text-muted-foreground mt-2">Current inventory across all locations</p>
        </div>
        <Button>Add Item</Button>
      </div>
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search SKU or name..." className="pl-9" />
        </div>
      </div>
      <div className="grid gap-4">
        {items.map((item) => (
          <Card key={item.sku}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5" />
                  <div>
                    <div>{item.name}</div>
                    <div className="text-sm text-muted-foreground font-normal">{item.sku}</div>
                  </div>
                </div>
                {item.qty < item.min && (
                  <div className="flex items-center gap-2 text-orange-500">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-sm">Low Stock</span>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Quantity</div>
                  <div className="text-2xl font-bold">{item.qty}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Min Level</div>
                  <div className="text-lg">{item.min}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Location</div>
                  <div className="text-lg">{item.location}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
