import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { QuickContactDock } from "@/components/layout/QuickContactDock";
import { SmoothScrollEnhancer } from "@/components/ui/SmoothScrollEnhancer";
import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsStrip } from "@/components/home/HighlightsStrip";
import { RoadmapTimelineSection } from "@/components/home/RoadmapTimelineSection";
import { RoadmapSelectorSection } from "@/components/home/RoadmapSelectorSection";
import { CoursesOverviewSection } from "@/components/home/CoursesOverviewSection";
import { TeachingTeamSection } from "@/components/home/TeachingTeamSection";
import { SubjectsAchievementsSection } from "@/components/home/SubjectsAchievementsSection";
import { StudentFeedbackSection } from "@/components/home/StudentFeedbackSection";
import { BrandValueBand } from "@/components/home/BrandValueBand";
import { EcosystemSection } from "@/components/home/EcosystemSection";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { ConsultationModal } from "@/components/home/ConsultationModal";
import { FaqSection } from "@/components/home/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  FAQ_ITEMS,
  FEATURED_COURSES,
  SECONDARY_PROGRAMS,
} from "@/lib/data/home";
import { buildCourseListSchema, buildFaqSchema } from "@/lib/seo/schema";

export default function HomePage() {
  const courseListSchema = buildCourseListSchema([
    ...FEATURED_COURSES.map((c) => ({
      name: `${c.code} — ${c.headlineLines.join(" ")}`,
      description: c.description,
      mode: c.modeBadge,
    })),
    ...SECONDARY_PROGRAMS.map((p) => ({
      name: `${p.code} — ${p.headline}`,
      description: p.description,
      mode: p.badge,
    })),
  ]);

  const faqSchema = buildFaqSchema(
    FAQ_ITEMS.map((item) => ({
      question: item.question,
      answer: `${item.answer}${item.ctaHighlight ?? ""}`,
    }))
  );

  return (
    <>
      <JsonLd data={courseListSchema} />
      <JsonLd data={faqSchema} />

      <SiteHeader />

      <main className="flex w-full flex-1 flex-col">
        <HeroSection />
        <HighlightsStrip />
        <RoadmapTimelineSection />
        <RoadmapSelectorSection />
        <CoursesOverviewSection />
        <TeachingTeamSection />
        <SubjectsAchievementsSection />
        <StudentFeedbackSection />
        <BrandValueBand />
        <EcosystemSection />
        <ConsultationSection />
        <FaqSection />
      </main>

      <SiteFooter />
      <QuickContactDock />
      <ConsultationModal />
      <SmoothScrollEnhancer />
    </>
  );
}
