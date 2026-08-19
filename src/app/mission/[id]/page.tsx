"use client";

import { use } from "react";
import { missionById } from "@/content";
import { MissionPlayer } from "@/components/MissionPlayer";

export default function MissionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const mission = missionById[id];
  if (!mission) return <p className="p-6">Misi tidak ditemukan.</p>;
  return <MissionPlayer mission={mission} />;
}
