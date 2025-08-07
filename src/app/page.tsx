"use client";

import { useState, type ChangeEvent } from "react";
import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { dmflags } from "@/lib/dmflags";

export default function DmFlagsTool() {
  const [dmFlagValue, setDmFlagValue] = useState<number>(0);
  const { toast } = useToast();

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (value === "") {
      setDmFlagValue(0);
      return;
    }
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 0) {
      setDmFlagValue(num);
    }
  };

  const handleCheckboxChange = (flagValue: number, checked: boolean) => {
    setDmFlagValue((currentValue) => {
      if (checked) {
        return currentValue | flagValue;
      } else {
        return currentValue & ~flagValue;
      }
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(String(dmFlagValue));
    toast({
      title: "Copied to clipboard!",
      description: `DMFlag value ${dmFlagValue} is ready to paste.`,
    });
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-8">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-primary">
            Quake II DMFlags Tool
          </CardTitle>
          <CardDescription>
            Instantly decode or encode DMFlags for your Quake II server. Check
            flags to build a value, or enter a value to see the flags.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <Label htmlFor="dmflag-input" className="text-lg font-semibold">
                DMFlag Value
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="dmflag-input"
                  type="number"
                  placeholder="e.g., 280084"
                  value={dmFlagValue === 0 ? "" : dmFlagValue}
                  onChange={handleInputChange}
                  className="text-lg"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={copyToClipboard}
                  aria-label="Copy DMFlag value"
                >
                  <Copy className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label className="text-lg font-semibold">Settings</Label>
              <TooltipProvider delayDuration={100}>
                <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {dmflags.map((flag) => (
                    <Tooltip key={flag.name}>
                      <TooltipTrigger asChild>
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            id={flag.name}
                            checked={(dmFlagValue & flag.value) === flag.value}
                            onCheckedChange={(checked) =>
                              handleCheckboxChange(flag.value, !!checked)
                            }
                            aria-label={flag.name}
                          />
                          <Label
                            htmlFor={flag.name}
                            className="font-mono cursor-pointer text-sm"
                          >
                            {flag.name}
                          </Label>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" align="start">
                        <p className="max-w-xs">{flag.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </TooltipProvider>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
