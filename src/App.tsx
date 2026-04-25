import React, { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Play, Code, Download, Copy, Sparkles, RefreshCw, Wand2 } from "lucide-react";
import { generateUI, GenerationConfig, GeneratedResult } from "@/lib/ui-generator";
import { motion, AnimatePresence } from "framer-motion";

function Designer() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  
  const [primaryColor, setPrimaryColor] = useState("#7c3aed");
  const [secondaryColor, setSecondaryColor] = useState("#1e1e2e");
  const [fontFamily, setFontFamily] = useState("Inter");
  const [density, setDensity] = useState<'compact'|'normal'|'spacious'>("normal");
  
  const [activeTab, setActiveTab] = useState("preview");

  const getIframeSrcDoc = (r: GeneratedResult) => {
    return '<!DOCTYPE html><html><head><style>' + r.css + '</style></head><body>' + r.html + '</body></html>';
  };

  const examplePrompts = [
    "Neon racing dashboard",
    "Glassmorphism login",
    "Music player UI",
    "Game HUD overlay",
    "Analytics dashboard minimal",
    "Cyberpunk chat interface"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // Fake AI delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 600));
    
    const config: GenerationConfig = {
      prompt,
      primaryColor,
      secondaryColor,
      fontFamily,
      density
    };
    
    const generated = generateUI(config);
    setResult(generated);
    setIsGenerating(false);
  };

  const handleRegenerate = () => {
    if (result) {
      handleGenerate();
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const parts = [
      '<!DOCTYPE html>\n<html lang="en">\n<head>\n',
      '<meta charset="UTF-8">\n',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n',
      '<title>Generated UI</title>\n',
      '<style>\n',
      result.css,
      '\n</style>\n</head>\n<body>\n',
      result.html,
      '\n</body>\n</html>'
    ];
    const fullHtml = parts.join('');
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated-ui.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col md:flex-row bg-background text-foreground dark overflow-hidden">
      {/* Left Panel - Controls */}
      <div className="w-full md:w-[40%] xl:w-[35%] h-auto md:h-full flex flex-col border-b md:border-b-0 md:border-r border-border bg-surface p-6 overflow-y-auto shrink-0">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-md bg-primary/20 flex items-center justify-center border border-primary/50 text-primary">
            <Sparkles size={18} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">AI UI Designer</h1>
        </div>

        <div className="flex-1 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Prompt</label>
            <Textarea 
              placeholder="Describe the UI you want to build..." 
              className="min-h-[120px] bg-background/50 resize-none focus-visible:ring-primary text-base"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <div className="flex flex-wrap gap-2 mt-1">
              {examplePrompts.map(ep => (
                <button 
                  key={ep} 
                  onClick={() => setPrompt(ep)}
                  className="text-xs bg-card hover:bg-card/80 border border-border px-2.5 py-1.5 rounded-full text-muted-foreground hover:text-foreground transition-colors"
                >
                  {ep}
                </button>
              ))}
            </div>
          </div>

          <Button 
            size="lg" 
            className="w-full h-14 text-base font-semibold shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all relative overflow-hidden group"
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-20 transition-opacity bg-[length:200%_auto] animate-gradient"></div>
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <Wand2 className="animate-spin" size={18} /> Generating...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles size={18} /> Generate UI
              </span>
            )}
          </Button>

          <div className="h-px w-full bg-border/50 my-2"></div>

          <div className="flex flex-col gap-5">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Theme Configuration</label>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-muted-foreground">Primary Color</label>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded border border-border overflow-hidden shrink-0">
                    <input 
                      type="color" 
                      value={primaryColor} 
                      onChange={e => setPrimaryColor(e.target.value)}
                      className="w-14 h-14 -m-2 cursor-pointer"
                    />
                  </div>
                  <Input value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="font-mono text-xs bg-background/50 h-10" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs text-muted-foreground">Surface Color</label>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded border border-border overflow-hidden shrink-0">
                    <input 
                      type="color" 
                      value={secondaryColor} 
                      onChange={e => setSecondaryColor(e.target.value)}
                      className="w-14 h-14 -m-2 cursor-pointer"
                    />
                  </div>
                  <Input value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} className="font-mono text-xs bg-background/50 h-10" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">Font Family</label>
              <Select value={fontFamily} onValueChange={setFontFamily}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select font" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Inter">Inter</SelectItem>
                  <SelectItem value="Space Grotesk">Space Grotesk</SelectItem>
                  <SelectItem value="Syne">Syne</SelectItem>
                  <SelectItem value="Fira Code">Fira Code</SelectItem>
                  <SelectItem value="JetBrains Mono">JetBrains Mono</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2 mt-2">
              <label className="text-xs text-muted-foreground flex justify-between">
                <span>Density</span>
                <span className="capitalize">{density}</span>
              </label>
              <Slider 
                value={[density === 'compact' ? 0 : density === 'normal' ? 50 : 100]} 
                max={100} 
                step={50}
                onValueChange={(v) => {
                  const val = v[0];
                  if (val === 0) setDensity('compact');
                  else if (val === 50) setDensity('normal');
                  else setDensity('spacious');
                }}
                className="mt-2"
              />
            </div>
            
            {result && (
              <Button variant="outline" className="mt-4 border-border text-foreground hover:bg-card" onClick={handleRegenerate}>
                <RefreshCw size={16} className="mr-2" /> Apply Changes
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Right Panel - Preview/Code */}
      <div className="w-full md:w-[60%] xl:w-[65%] flex-1 md:h-full min-h-0 bg-background flex flex-col p-4 md:p-6">
        {result ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <TabsList className="bg-surface border border-border">
                <TabsTrigger value="preview" className="data-[state=active]:bg-card">Preview</TabsTrigger>
                <TabsTrigger value="html" className="data-[state=active]:bg-card font-mono text-xs">HTML</TabsTrigger>
                <TabsTrigger value="css" className="data-[state=active]:bg-card font-mono text-xs">CSS</TabsTrigger>
              </TabsList>
              
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="h-9 gap-2" onClick={() => {
                  const content = activeTab === 'css' ? result.css : activeTab === 'html' ? result.html : result.html + '\n\n<style>\n' + result.css + '\n</style>';
                  navigator.clipboard.writeText(content);
                }}>
                  <Copy size={14} /> Copy {activeTab === 'preview' ? 'All Code' : activeTab.toUpperCase()}
                </Button>
                <Button size="sm" className="h-9 gap-2 bg-primary hover:bg-primary/90" onClick={handleDownload}>
                  <Download size={14} /> Export
                </Button>
              </div>
            </div>

            <div className="flex-1 w-full relative min-h-0">
              <AnimatePresence mode="wait">
                <TabsContent value="preview" className="h-full m-0 border-none outline-none data-[state=active]:flex flex-col relative" asChild forceMount>
                  {activeTab === 'preview' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 w-full h-full flex flex-col"
                    >
                      <div className="w-full h-8 bg-surface rounded-t-lg border border-border border-b-0 flex items-center px-4 gap-2">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="mx-auto bg-background/50 rounded-md px-3 py-1 text-[10px] text-muted-foreground font-mono flex items-center gap-2">
                          <span>localhost:3000</span>
                        </div>
                      </div>
                      <div className="flex-1 border border-border rounded-b-lg overflow-hidden bg-background relative">
                        <iframe 
                          srcDoc={getIframeSrcDoc(result)}
                          className="w-full h-full border-none bg-transparent"
                          sandbox="allow-scripts"
                          title="Preview"
                        />
                      </div>
                    </motion.div>
                  )}
                </TabsContent>
                
                <TabsContent value="html" className="h-full m-0 border-none outline-none data-[state=active]:block relative" asChild forceMount>
                  {activeTab === 'html' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <Card className="w-full h-full bg-surface border-border overflow-hidden flex flex-col">
                        <div className="w-full h-10 border-b border-border bg-card/50 flex items-center px-4 text-xs font-mono text-muted-foreground">
                          index.html
                        </div>
                        <div className="flex-1 overflow-auto p-4 bg-[#0d0d14]">
                          <pre className="text-sm font-mono text-gray-300 whitespace-pre-wrap break-all">
                            {result.html}
                          </pre>
                        </div>
                      </Card>
                    </motion.div>
                  )}
                </TabsContent>

                <TabsContent value="css" className="h-full m-0 border-none outline-none data-[state=active]:block relative" asChild forceMount>
                  {activeTab === 'css' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <Card className="w-full h-full bg-surface border-border overflow-hidden flex flex-col">
                        <div className="w-full h-10 border-b border-border bg-card/50 flex items-center px-4 text-xs font-mono text-muted-foreground">
                          styles.css
                        </div>
                        <div className="flex-1 overflow-auto p-4 bg-[#0d0d14]">
                          <pre className="text-sm font-mono text-[#06b6d4] whitespace-pre-wrap break-all">
                            {result.css}
                          </pre>
                        </div>
                      </Card>
                    </motion.div>
                  )}
                </TabsContent>
              </AnimatePresence>
            </div>
          </Tabs>
        ) : (
          <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-border rounded-xl bg-surface/30">
            <div className="text-center max-w-md flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-card flex items-center justify-center text-muted-foreground mb-2">
                <Wand2 size={32} />
              </div>
              <h2 className="text-2xl font-semibold">Ready to design</h2>
              <p className="text-muted-foreground text-sm">
                Describe the UI you want to build in the prompt area. The AI Layout Engine will generate the HTML, CSS, and interactive preview instantly.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <TooltipProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Switch>
          <Route path="/" component={Designer} />
        </Switch>
      </WouterRouter>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;