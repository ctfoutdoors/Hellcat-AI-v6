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
  const { theme, setTheme, fontSize, setFontSize } = useTheme();

  const themeOptions = [
    { value: "system", label: "System", description: "Match your operating system theme" },
    { value: "hellcat", label: "HellcatAI", description: "Dark slate with vibrant green accents" },
    { value: "blue", label: "Blue (ShipStation)", description: "Default theme with ShipStation green accents" },
    { value: "dark-gray", label: "Dark Gray", description: "Professional dark gray theme" },
    { value: "night", label: "Night (Black)", description: "Off-black theme for OLED displays" },
    { value: "light", label: "Light", description: "Clean light theme for daytime use" },
  ];
  
  const fontSizeOptions = [
    { value: "small", label: "Small", description: "11px base size" },
    { value: "medium", label: "Medium", description: "13px base size (default)" },
    { value: "large", label: "Large", description: "15px base size" },
    { value: "extra-large", label: "Extra Large", description: "17px base size" },
  ];

  const currentTheme = themeOptions.find(t => t.value === theme);
  const currentFontSize = fontSizeOptions.find(f => f.value === fontSize);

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
          
          {/* Font Size Selector */}
          <div className="space-y-3">
            <Label htmlFor="font-size-select" className="text-base font-medium">
              Font Size
            </Label>
            <Select value={fontSize} onValueChange={(value: any) => setFontSize(value)}>
              <SelectTrigger id="font-size-select" className="w-full max-w-md">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {fontSizeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex flex-col">
                      <span className="font-medium">{option.label}</span>
                      <span className="text-xs text-muted-foreground">{option.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {currentFontSize && (
              <p className="text-sm text-muted-foreground">
                {currentFontSize.description}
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
