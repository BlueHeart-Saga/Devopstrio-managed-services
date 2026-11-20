/**
 * Automated Service Architecture & Data Governance Validator
 * Validates:
 * 1. Duplicate service slugs
 * 2. Invalid category values
 * 3. Missing required fields and sections
 * 4. Broken related-service references
 * 5. SEO metadata completeness
 * 6. Claim approval & governance classifications
 * 7. Case study compliance (representative disclaimers & testimonial gating)
 */

import { servicesData } from "../src/data/servicesData";
import { ServiceCategory, ClaimClassification } from "../src/types";

const VALID_CATEGORIES: ServiceCategory[] = [
  "it-management",
  "cloud",
  "cybersecurity",
  "devops",
  "infrastructure",
  "ai-ops",
];

const VALID_CLASSIFICATIONS: ClaimClassification[] = [
  "contractual",
  "operational",
  "representative",
];

interface ValidationIssue {
  serviceId: string;
  slug: string;
  type: "ERROR" | "WARNING";
  category: "SLUG" | "CATEGORY" | "REQUIRED_FIELD" | "RELATED_SERVICE" | "SEO" | "GOVERNANCE";
  message: string;
}

export function validateAllServices() {
  const issues: ValidationIssue[] = [];
  const slugCounts = new Map<string, number>();
  const allSlugs = new Set(servicesData.map((s) => s.slug));

  console.log(`\n======================================================`);
  console.log(`🔍 Devopstrio MSP – Service Data & Governance Validator`);
  console.log(`Total services in registry: ${servicesData.length}`);
  console.log(`======================================================\n`);

  for (const service of servicesData) {
    // 1. Check duplicate slugs
    const count = (slugCounts.get(service.slug) || 0) + 1;
    slugCounts.set(service.slug, count);
    if (count > 1) {
      issues.push({
        serviceId: service.id,
        slug: service.slug,
        type: "ERROR",
        category: "SLUG",
        message: `Duplicate slug detected: "${service.slug}".`,
      });
    }

    // 2. Check category validity
    if (!VALID_CATEGORIES.includes(service.category)) {
      issues.push({
        serviceId: service.id,
        slug: service.slug,
        type: "ERROR",
        category: "CATEGORY",
        message: `Invalid category "${service.category}". Must be one of: ${VALID_CATEGORIES.join(", ")}.`,
      });
    }

    // 3. Check base required fields
    const requiredBaseFields: (keyof typeof service)[] = [
      "id",
      "slug",
      "title",
      "category",
      "shortDescription",
      "heroHeadline",
      "heroSubheadline",
      "businessChallenges",
      "devopstrioSolution",
      "scopeOfServices",
      "keyCapabilities",
      "technologies",
      "businessBenefits",
      "faqs",
    ];

    for (const field of requiredBaseFields) {
      const val = (service as any)[field];
      if (!val || (Array.isArray(val) && val.length === 0)) {
        issues.push({
          serviceId: service.id,
          slug: service.slug,
          type: "ERROR",
          category: "REQUIRED_FIELD",
          message: `Missing or empty required field: "${String(field)}".`,
        });
      }
    }

    // 4. Check SEO metadata
    if (!service.seoTitle) {
      issues.push({
        serviceId: service.id,
        slug: service.slug,
        type: "WARNING",
        category: "SEO",
        message: `Missing dedicated seoTitle. Falling back to default "${service.title} | Devopstrio Managed Services".`,
      });
    }
    if (!service.seoDescription) {
      issues.push({
        serviceId: service.id,
        slug: service.slug,
        type: "WARNING",
        category: "SEO",
        message: `Missing dedicated seoDescription. Falling back to shortDescription.`,
      });
    }

    // 5. Check related-services references
    if (service.relatedServices && service.relatedServices.length > 0) {
      for (const relSlug of service.relatedServices) {
        if (!allSlugs.has(relSlug)) {
          issues.push({
            serviceId: service.id,
            slug: service.slug,
            type: "ERROR",
            category: "RELATED_SERVICE",
            message: `Broken related service reference: "${relSlug}" does not exist in servicesData.`,
          });
        }
      }
    }

    // 6. Check claims governance
    if (service.claims) {
      for (const claim of service.claims) {
        if (!VALID_CLASSIFICATIONS.includes(claim.classification)) {
          issues.push({
            serviceId: service.id,
            slug: service.slug,
            type: "ERROR",
            category: "GOVERNANCE",
            message: `Claim "${claim.label}" has invalid classification "${claim.classification}".`,
          });
        }
        if (claim.approved === false) {
          issues.push({
            serviceId: service.id,
            slug: service.slug,
            type: "WARNING",
            category: "GOVERNANCE",
            message: `Claim "${claim.label}" is marked approved: false and will be stripped from production rendering.`,
          });
        }
      }
    }

    // 7. Check case study governance
    if (service.caseStudy) {
      if (service.caseStudy.type === "representative" && service.caseStudy.testimonialQuote && !service.caseStudy.authorizationVerified) {
        issues.push({
          serviceId: service.id,
          slug: service.slug,
          type: "ERROR",
          category: "GOVERNANCE",
          message: `Representative case study has testimonialQuote without authorizationVerified: true. Quotes must be gated.`,
        });
      }
    }
  }

  // Summary
  const errors = issues.filter((i) => i.type === "ERROR");
  const warnings = issues.filter((i) => i.type === "WARNING");

  console.log(`Validation Results:`);
  console.log(`  ❌ Errors:   ${errors.length}`);
  console.log(`  ⚠️  Warnings: ${warnings.length}\n`);

  if (errors.length > 0) {
    console.error(`🚨 ERRORS FOUND:`);
    errors.forEach((err) => {
      console.error(`  - [${err.category}] Service "${err.slug}": ${err.message}`);
    });
  }

  if (warnings.length > 0) {
    console.warn(`💡 ADVISORIES / WARNINGS:`);
    warnings.forEach((warn) => {
      console.warn(`  - [${warn.category}] Service "${warn.slug}": ${warn.message}`);
    });
  }

  if (errors.length === 0) {
    console.log(`\n✅ ALL ARCHITECTURAL AND DATA VALIDATIONS PASSED!`);
    console.log(`- 0 duplicate slugs across ${servicesData.length} service records`);
    console.log(`- 100% valid category classifications`);
    console.log(`- All base required sections present across all services`);
    console.log(`- 0 broken related-service links`);
    console.log(`- Strict claim & case study governance enforced`);
  }

  return {
    success: errors.length === 0,
    totalServices: servicesData.length,
    errors,
    warnings,
  };
}

// Run standalone if executed directly
if (require.main === module) {
  const result = validateAllServices();
  if (!result.success) {
    process.exit(1);
  }
}
