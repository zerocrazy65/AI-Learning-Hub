import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonViewClient } from "@/components/lesson/LessonViewClient";
import { getAllLessonParams, getLessonPageData } from "@/lib/lessons";

interface LessonPageProps {
  params: Promise<{ slug: string; lessonSlug: string }>;
}

export function generateStaticParams() {
  return getAllLessonParams();
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { slug, lessonSlug } = await params;
  const data = getLessonPageData(slug, lessonSlug);
  if (!data) {
    return { title: "ไม่พบบทเรียน · AI Learning Hub" };
  }
  return {
    title: `บท ${data.lesson.code}: ${data.lesson.titleTh} · AI Learning Hub`,
    description: data.lesson.summaryTh,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug, lessonSlug } = await params;
  const data = getLessonPageData(slug, lessonSlug);
  if (!data) {
    notFound();
  }

  return (
    <LessonViewClient
      mod={data.mod}
      lesson={data.lesson}
      lessonSlug={data.lessonSlug}
      deepDive={data.deepDive}
      prev={data.prev}
      next={data.next}
      globalPosition={data.globalPosition}
      totalLessons={data.totalLessons}
    />
  );
}
