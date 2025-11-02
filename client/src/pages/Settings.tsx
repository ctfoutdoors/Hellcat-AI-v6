import { useTheme } from "@/contexts/ThemeContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Palette, Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  const { theme, setTheme } = useTheme();

  const themeOptions = [
    { value: "blue", label: "Blue (ShipStation)", description: "Default theme with ShipStation green accents" },
    { value: "dark", label: "Dark Gray", description: "Professional dark gray theme" },
    { value: "night", label: "Night (Black)", description: "Pure black theme for OLED displays" },
    { value: "light", label: "Light", description: "Clean light theme for daytime use" },
  ];

  const currentTheme = themeOptions.find(t => t.value === theme);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <SettingsIcon className="text-primary" size={32} />
          Settings
        </h1>
        <p className="text-muted-foreground mt-2">
          Configure your Hellcat AI V4 preferences
        </p>
      </div>

      {/* Design Section */}
      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="text-primary" size={20} />
            Design & Appearance
          </CardTitle>
          <CardDescription>
            Customize the visual appearance of your workspace
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Selector */}
          <div className="space-y-3">
            <Label htmlFor="theme-select" className="text-base font-medium">
              Color Theme
            </Label>
            <Select value={theme} onValueChange={(value: any) => setTheme(value)}>
              <SelectTrigger id="theme-select" className="w-full max-w-md">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {themeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex flex-col">
                      <span className="font-medium">{option.label}</span>
                      <span className="text-xs text-muted-foreground">{option.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {currentTheme && (
              <p className="text-sm text-muted-foreground">
                {currentTheme.description}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Other Settings Sections (Placeholder) */}
      <Card className="glass">
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>
            Coming in future phases
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Additional settings will be added as we build out the platform.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
