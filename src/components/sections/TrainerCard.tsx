"use client";

import { Trainer } from "@/types";
import { locations } from "@/data/locations";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface TrainerCardProps {
  trainer: Trainer;
}

export default function TrainerCard({ trainer }: TrainerCardProps) {
  const location = locations.find((l) => l.id === trainer.locationId);

  return (
    <Card className="overflow-hidden group relative">
      {/* Photo placeholder */}
      <div className="aspect-[4/5] bg-background-secondary flex items-center justify-center relative">
        <span className="text-text-secondary text-sm font-heading">
          {trainer.nameEn}
        </span>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6">
          <div className="text-center">
            <p className="text-gold font-heading font-bold text-sm mb-3">
              SPECIALTIES
            </p>
            <div className="flex flex-wrap gap-2 justify-center mb-4">
              {trainer.specialties.map((s) => (
                <Badge key={s} variant="outline">
                  {s}
                </Badge>
              ))}
            </div>
            <p className="text-gold font-heading font-bold text-sm mb-2 mt-4">
              CERTIFICATIONS
            </p>
            <ul className="text-text-secondary text-xs space-y-1">
              {trainer.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="outline">{trainer.role}</Badge>
          <span className="text-text-secondary text-xs">
            {location?.name.replace("IRON GATE FITNESS ", "")}
          </span>
        </div>
        <h3 className="font-heading text-lg font-bold text-text-primary mt-2">
          {trainer.name}
        </h3>
        <p className="text-text-secondary text-xs font-heading tracking-wider mb-2">
          {trainer.nameEn}
        </p>
        <p className="text-text-secondary text-sm leading-relaxed">
          &ldquo;{trainer.message}&rdquo;
        </p>
        <p className="text-text-secondary text-xs mt-2">
          経験: {trainer.experience}
        </p>
      </div>
    </Card>
  );
}
