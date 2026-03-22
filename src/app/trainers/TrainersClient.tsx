"use client";

import { trainers } from "@/data/trainers";
import { locations } from "@/data/locations";
import Tabs from "@/components/ui/Tabs";
import TrainerCard from "@/components/sections/TrainerCard";
import StaggerChildren, {
  StaggerItem,
} from "@/components/animations/StaggerChildren";

const tabItems = [
  { id: "all", label: "全店舗" },
  ...locations.map((l) => ({
    id: l.id,
    label: l.name.replace("IRON GATE FITNESS ", ""),
  })),
];

export default function TrainersClient() {
  return (
    <Tabs items={tabItems}>
      {(activeId) => {
        const filtered =
          activeId === "all"
            ? trainers
            : trainers.filter((t) => t.locationId === activeId);
        return (
          <StaggerChildren
            key={activeId}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((trainer) => (
              <StaggerItem key={trainer.id}>
                <TrainerCard trainer={trainer} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        );
      }}
    </Tabs>
  );
}
