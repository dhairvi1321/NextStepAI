import React, { useState } from "react";
import { useGenerateRoadmap } from "@workspace/api-client-react";
import type { Roadmap, RoadmapStage } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Map, Flag, Target, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function RoadmapPage() {
  const [goal, setGoal] = useState("");
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  
  const generateRoadmap = useGenerateRoadmap();

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setRoadmap(null);
    generateRoadmap.mutate(
      { data: { goal } },
      {
        onSuccess: (data) => {
          setRoadmap(data);
        }
      }
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8 md:mb-12 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4 text-primary">
          <Map className="w-8 h-8" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Career Roadmap Generator</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Enter your ultimate career goal, and our AI will break it down into actionable stages, required skills, and realistic timelines.
        </p>
        
        <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <Input
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g., Senior Full Stack Developer, Product Manager at FAANG"
            className="h-12 text-base px-4 bg-card"
            disabled={generateRoadmap.isPending}
            data-testid="input-roadmap-goal"
          />
          <Button 
            type="submit" 
            className="h-12 px-8 font-medium" 
            disabled={!goal.trim() || generateRoadmap.isPending}
            data-testid="button-generate-roadmap"
          >
            {generateRoadmap.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate"
            )}
          </Button>
        </form>
      </div>

      <div className="space-y-8">
        {generateRoadmap.isPending && (
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-muted before:to-transparent">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-muted text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                </div>
                <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 shadow-sm border-muted">
                  <Skeleton className="h-6 w-1/3 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-6" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                    <Skeleton className="h-6 w-24 rounded-full" />
                  </div>
                </Card>
              </div>
            ))}
          </div>
        )}

        {roadmap && !generateRoadmap.isPending && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="bg-card border rounded-2xl p-6 mb-10 text-center max-w-3xl mx-auto shadow-sm">
              <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Target Goal</div>
              <h2 className="text-2xl font-bold">{roadmap.goal}</h2>
            </div>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-muted before:via-border before:to-muted">
              {roadmap.stages.map((stage: RoadmapStage, idx: number) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${idx === roadmap.stages.length - 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    {idx === roadmap.stages.length - 1 ? <Flag className="w-4 h-4" /> : <span className="text-sm font-bold">{idx + 1}</span>}
                  </div>
                  
                  <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover:shadow-md transition-shadow hover:border-primary/50 relative overflow-hidden group-hover:-translate-y-1 duration-300">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors"></div>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start gap-4">
                        <CardTitle className="text-xl leading-tight">{stage.title}</CardTitle>
                        <Badge variant="outline" className="shrink-0 font-medium whitespace-nowrap bg-background">
                          {stage.timeline}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base text-foreground/80 mb-6">
                        {stage.description}
                      </CardDescription>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                          <Target className="w-4 h-4" /> Key Skills to Master
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {stage.skills.map((skill: string, sIdx: number) => (
                            <Badge key={sIdx} variant="secondary" className="bg-secondary/50 hover:bg-secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {!roadmap && !generateRoadmap.isPending && (
          <div className="flex flex-col items-center justify-center py-16 text-center opacity-50">
            <Map className="w-16 h-16 mb-4 text-muted-foreground" />
            <h3 className="text-xl font-medium">Your journey starts here</h3>
            <p className="max-w-md mt-2 text-muted-foreground">Enter a goal above to map out your career progression with structured milestones.</p>
          </div>
        )}
      </div>
    </div>
  );
}
