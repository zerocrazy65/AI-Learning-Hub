import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuleViewClient } from "@/components/module/ModuleViewClient";
import {
  getAdjacentModules,
  getModuleBySlug,
  MODULES_IN_SEQUENCE,
} from "@/lib/curriculum";

interface ModulePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MODULES_IN_SEQUENCE.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { slug } = await params;
  const mod = getModuleBySlug(slug);
  if (!mod) {
    return { title: "ไม่พบโมดูล · AI Learning Hub" };
  }
  return {
    title: `${mod.code}: ${mod.titleTh} · AI Learning Hub`,
    description: mod.subtitleTh,
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { slug } = await params;
  const mod = getModuleBySlug(slug);
  if (!mod) {
    notFound();
  }
  const { prev, next } = getAdjacentModules(slug);
  return <ModuleViewClient mod={mod} prev={prev} next={next} />;
}
