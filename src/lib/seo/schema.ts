import type {
  BreadcrumbList,
  Course,
  EducationalOrganization,
  FAQPage,
  ItemList,
  WebSite,
  WithContext,
} from "schema-dts";
import { SITE_CONFIG } from "./site";

export function buildOrganizationSchema(): WithContext<EducationalOrganization> {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.defaultDescription,
    telephone: "+84-812-352-005",
    areaServed: "VN",
    sameAs: [
      SITE_CONFIG.ecosystem.molycsca,
      SITE_CONFIG.ecosystem.molycourse,
      SITE_CONFIG.zaloUrl,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+84-812-352-005",
      contactType: "customer support",
      areaServed: "VN",
      availableLanguage: ["Vietnamese", "Chinese"],
    },
  };
}

export function buildWebsiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    inLanguage: "vi-VN",
    description: SITE_CONFIG.defaultDescription,
  };
}

export function buildCourseListSchema(
  courses: Array<{ name: string; description: string; mode: string }>
): WithContext<ItemList> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Khóa học luyện thi CSCA tại MolyStudy",
    itemListElement: courses.map((course, index) => {
      const courseNode: Course = {
        "@type": "Course",
        name: course.name,
        description: course.description,
        provider: {
          "@type": "EducationalOrganization",
          name: SITE_CONFIG.name,
          sameAs: SITE_CONFIG.url,
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: course.mode,
        },
      };

      return {
        "@type": "ListItem",
        position: index + 1,
        item: courseNode,
      };
    }),
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}
