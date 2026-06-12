import React, { useState } from "react";
import { useListProjects } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Code2, FolderGit2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

// Simple useDebounce hook implementation inline since it wasn't listed as provided
function useDebounceValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounceValue(search, 300);
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "advanced" | "all">("all");

  const queryParams = {
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(difficulty !== "all" ? { difficulty } : {}),
  };

  const { data: projects, isLoading, isError } = useListProjects(queryParams, {
    query: {
      queryKey: ["projects", debouncedSearch, difficulty],
      // Orval generated hook will merge this properly
    }
  });

  const difficulties: { label: string; value: "beginner" | "intermediate" | "advanced" | "all" }[] = [
    { label: "All Levels", value: "all" },
    { label: "Beginner", value: "beginner" },
    { label: "Intermediate", value: "intermediate" },
    { label: "Advanced", value: "advanced" },
  ];

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "beginner": return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border-emerald-500/20";
      case "intermediate": return "bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 border-blue-500/20";
      case "advanced": return "bg-purple-500/10 text-purple-600 dark:text-purple-400 hover:bg-purple-500/20 border-purple-500/20";
      default: return "bg-secondary";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
          <FolderGit2 className="w-8 h-8 text-primary" />
          Project Recommendations
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl">
          Build your portfolio with purposeful projects. Filter by difficulty and tech stack to find the perfect next challenge to showcase your skills.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search projects or tech stack (e.g., React, Python)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-12 bg-card text-base"
            data-testid="input-project-search"
          />
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {difficulties.map((diff) => (
            <Button
              key={diff.value}
              variant={difficulty === diff.value ? "default" : "outline"}
              className="h-12"
              onClick={() => setDifficulty(diff.value)}
              data-testid={`button-filter-${diff.value}`}
            >
              {diff.label}
            </Button>
          ))}
        </div>
      </div>

      {isError && (
        <div className="p-8 text-center bg-destructive/10 text-destructive rounded-xl border border-destructive/20 flex flex-col items-center">
          <AlertCircle className="w-10 h-10 mb-2" />
          <h3 className="font-semibold text-lg">Error loading projects</h3>
          <p>Please try again later.</p>
        </div>
      )}

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Skeleton className="h-5 w-24 rounded-full" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
                <Skeleton className="h-7 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!isLoading && !isError && projects && projects.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center px-4 border rounded-2xl border-dashed bg-card/50">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Code2 className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-semibold mb-2">No projects found</h3>
          <p className="text-muted-foreground max-w-md">
            We couldn't find any projects matching your current filters. Try adjusting your search term or difficulty level.
          </p>
          <Button 
            variant="outline" 
            className="mt-6"
            onClick={() => { setSearch(""); setDifficulty("all"); }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {!isLoading && !isError && projects && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <Card className="flex flex-col h-full hover:border-primary/50 hover:shadow-md transition-all group overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
                <CardHeader>
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <Badge variant="outline" className="bg-secondary/50 font-medium">
                      {project.category}
                    </Badge>
                    <Badge variant="outline" className={`capitalize font-medium border ${getDifficultyColor(project.difficulty)}`}>
                      {project.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl line-clamp-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm mt-2 line-clamp-3 text-foreground/70">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-background border shadow-sm text-xs font-mono">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
