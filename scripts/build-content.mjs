import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compileMarkdownWithToc } from "./markdown-compiler.mjs";
import {
  AboutPageSchema,
  CategorySchema,
  FaqPageSchema,
  LegalPageSchema,
  PostSchema,
  PricingPageSchema,
  RedirectsFileSchema,
  ServiceSchema,
  SiteSettingsSchema,
  TemplateSchema,
  TestimonialSchema,
} from "./content-schemas-core.mjs";

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, "content");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const OUTPUT_FILE = path.join(ROOT_DIR, "generated", "content.ts");

function readJson(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required content file: ${filePath}`);
  }
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(raw);
}

function listFiles(dirPath, ext) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(ext))
    .sort((a, b) => a.localeCompare(b));
}

function normalizeDate(val) {
  if (val instanceof Date) {
    return val.toISOString().slice(0, 10);
  }
  return String(val ?? "").trim();
}

function assertUniqueSlugs(items, label) {
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate slug "${item.slug}" found in ${label}`);
    }
    seen.add(item.slug);
  }
}

function assertLocalImageExists(imgPath, contextLabel) {
  if (!imgPath || !imgPath.startsWith("/")) return;
  const fullPath = path.join(PUBLIC_DIR, imgPath.replace(/^\//, ""));
  if (!fs.existsSync(fullPath)) {
    throw new Error(
      `Missing image asset "${imgPath}" referenced by ${contextLabel}`
    );
  }
}

function compileCollectionJson(dirName, schema, label) {
  const dir = path.join(CONTENT_DIR, dirName);
  const files = listFiles(dir, ".json");
  const items = files.map((file) => {
    const slug = file.replace(/\.json$/, "");
    const raw = readJson(path.join(dir, file));
    return schema.parse({ slug, ...raw });
  });
  assertUniqueSlugs(items, label);
  return items;
}

function compileLegalPage(fileName, slug) {
  const fullPath = path.join(CONTENT_DIR, "pages", fileName);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing legal page file: ${fullPath}`);
  }
  const raw = fs.readFileSync(fullPath, "utf8").replace(/^\uFEFF/, "");
  const parsed = matter(raw);
  const compiled = compileMarkdownWithToc(parsed.content);
  return LegalPageSchema.parse({
    slug,
    title: parsed.data.title,
    updatedAt: normalizeDate(parsed.data.updatedAt),
    seoTitle: parsed.data.seoTitle,
    seoDescription: parsed.data.seoDescription,
    html: compiled.html,
  });
}

function main() {
  const siteSettings = SiteSettingsSchema.parse(
    readJson(path.join(CONTENT_DIR, "settings", "site.json"))
  );
  assertLocalImageExists(siteSettings.defaultOgImage, "siteSettings.defaultOgImage");

  const redirectsFile = RedirectsFileSchema.parse(
    readJson(path.join(CONTENT_DIR, "settings", "redirects.json"))
  );

  const services = compileCollectionJson("services", ServiceSchema, "services").sort(
    (a, b) => a.order - b.order
  );
  for (const s of services) {
    assertLocalImageExists(s.heroImage, `service:${s.slug}`);
    if (s.ogImage) assertLocalImageExists(s.ogImage, `service:${s.slug}.ogImage`);
  }

  const templates = compileCollectionJson("templates", TemplateSchema, "templates");
  for (const t of templates) {
    assertLocalImageExists(t.image, `template:${t.slug}`);
  }

  const testimonials = compileCollectionJson(
    "testimonials",
    TestimonialSchema,
    "testimonials"
  );
  for (const t of testimonials) {
    if (t.projectImage) {
      assertLocalImageExists(t.projectImage, `testimonial:${t.slug}.projectImage`);
    }
  }

  const categories = compileCollectionJson(
    "categories",
    CategorySchema,
    "categories"
  );
  const categorySlugs = new Set(categories.map((c) => c.slug));

  const postsDir = path.join(CONTENT_DIR, "posts");
  const postFiles = listFiles(postsDir, ".mdx");
  const posts = postFiles
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(postsDir, file), "utf8").replace(/^\uFEFF/, "");
      const parsed = matter(raw);
      const compiled = compileMarkdownWithToc(parsed.content);

      const post = PostSchema.parse({
        slug,
        title: parsed.data.title,
        excerpt: parsed.data.excerpt,
        category: parsed.data.category,
        publishedAt: normalizeDate(parsed.data.publishedAt),
        draft: Boolean(parsed.data.draft),
        featured: Boolean(parsed.data.featured),
        coverImage: parsed.data.coverImage,
        ogImage: parsed.data.ogImage || "",
        focusKeyword: parsed.data.focusKeyword,
        seoTitle: parsed.data.seoTitle,
        seoDescription: parsed.data.seoDescription,
        readingTimeMinutes: compiled.readingTimeMinutes,
        toc: compiled.toc,
        html: compiled.html,
      });

      if (!categorySlugs.has(post.category)) {
        throw new Error(
          `Post "${post.slug}" references unknown category "${post.category}"`
        );
      }
      assertLocalImageExists(post.coverImage, `post:${post.slug}`);
      if (post.ogImage) assertLocalImageExists(post.ogImage, `post:${post.slug}.ogImage`);
      return post;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  assertUniqueSlugs(posts, "posts");

  const aboutPage = AboutPageSchema.parse(
    readJson(path.join(CONTENT_DIR, "pages", "about.json"))
  );
  const faqPage = FaqPageSchema.parse(
    readJson(path.join(CONTENT_DIR, "pages", "faq.json"))
  );
  const pricingPage = PricingPageSchema.parse(
    readJson(path.join(CONTENT_DIR, "pages", "pricing.json"))
  );
  const privacy = compileLegalPage("privacy.mdx", "chinh-sach-bao-mat");
  const paymentTerms = compileLegalPage(
    "payment-terms.mdx",
    "quy-dinh-thanh-toan-ban-giao"
  );

  const bundle = {
    siteSettings,
    redirects: redirectsFile.rules,
    services,
    templates,
    testimonials,
    categories,
    posts,
    aboutPage,
    faqPage,
    pricingPage,
    legalPages: {
      privacy,
      paymentTerms,
    },
  };

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  const fileBanner =
    "// AUTO-GENERATED BY scripts/build-content.mjs — DO NOT EDIT MANUALLY.\n";
  const tsOutput = `${fileBanner}import type { CompiledContentBundle } from "../lib/content-schema";\n\nexport const GENERATED_CONTENT: CompiledContentBundle = ${JSON.stringify(bundle, null, 2)};\n`;

  fs.writeFileSync(OUTPUT_FILE, tsOutput, "utf8");
  console.log(
    `[build-content] Compiled ${services.length} services, ${templates.length} templates, ${testimonials.length} testimonials, ${posts.length} posts into generated/content.ts`
  );
}

main();
