"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { SPORT_OPTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FiltersBarProps = {
  initialQuery: string;
  initialSport: string;
};

export function FiltersBar({ initialQuery, initialSport }: FiltersBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [sport, setSport] = useState(initialSport);

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (query.trim()) {
      params.set("q", query.trim());
    }
    if (sport !== "all") {
      params.set("sport", sport);
    }
    const suffix = params.toString();
    router.push(`/dashboard${suffix ? `?${suffix}` : ""}`);
  };

  const resetFilters = () => {
    setQuery("");
    setSport("all");
    router.push("/dashboard");
  };

  return (
    <form
      className="flex flex-col gap-3 rounded-3xl border border-border/70 bg-card/70 p-4 shadow-lg shadow-primary/5 backdrop-blur md:flex-row md:items-center md:justify-between"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilters();
      }}
    >
      <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-center">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by event name"
        />
        <Select value={sport} onValueChange={setSport}>
          <SelectTrigger className="md:w-60">
            <SelectValue placeholder="Filter by sport" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All sports</SelectItem>
            {SPORT_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit">
          Apply filters
        </Button>
        <Button type="button" variant="ghost" onClick={resetFilters}>
          Reset
        </Button>
      </div>
    </form>
  );
}
