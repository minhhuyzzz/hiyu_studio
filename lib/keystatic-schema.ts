import { collection, fields, singleton } from "@keystatic/core";

export const siteSettingsSingleton = singleton({
  label: "Cấu hình chung (Site Settings)",
  path: "content/settings/site",
  format: { data: "json" },
  schema: {
    brandName: fields.text({
      label: "Tên thương hiệu",
      defaultValue: "Hiyu Studio",
      validation: { isRequired: true },
    }),
    tagline: fields.text({
      label: "Khẩu hiệu (Tagline)",
      validation: { isRequired: true },
    }),
    description: fields.text({
      label: "Mô tả SEO mặc định",
      multiline: true,
      validation: { isRequired: true, length: { max: 300 } },
    }),
    phone: fields.text({
      label: "Số điện thoại hiển thị",
      validation: { isRequired: true },
    }),
    zaloPhone: fields.text({
      label: "Số Zalo (chỉ gồm chữ số, vd: 0777868762)",
      validation: { isRequired: true },
    }),
    zaloUrl: fields.url({
      label: "Liên kết Zalo trực tiếp",
      validation: { isRequired: true },
    }),
    telegramUrl: fields.url({
      label: "Liên kết Telegram liên hệ",
    }),
    facebookUrl: fields.url({
      label: "Liên kết Fanpage Facebook",
    }),
    tiktokUrl: fields.url({
      label: "Liên kết TikTok",
    }),
    instagramUrl: fields.url({
      label: "Liên kết Instagram",
    }),
    threadsUrl: fields.url({
      label: "Liên kết Threads",
    }),
    email: fields.text({
      label: "Email liên hệ",
      validation: { isRequired: true },
    }),
    address: fields.text({
      label: "Địa chỉ / Khu vực hoạt động",
      validation: { isRequired: true },
    }),
    workingHours: fields.text({
      label: "Giờ làm việc",
      validation: { isRequired: true },
    }),
    brochureUrl: fields.text({
      label: "Link Hồ sơ năng lực / Bảng giá PDF (để trống nếu chưa dùng)",
    }),
    defaultOgImage: fields.text({
      label: "Ảnh OpenGraph mặc định (/images/...)",
      defaultValue: "/images/og-default.svg",
    }),
    announcementBar: fields.object(
      {
        enabled: fields.checkbox({
          label: "Bật thanh thông báo trên đầu trang",
          defaultValue: false,
        }),
        text: fields.text({
          label: "Nội dung thông báo",
        }),
        href: fields.text({
          label: "Đường dẫn khi bấm vào thông báo",
        }),
      },
      { label: "Thanh thông báo (Announcement Bar)" }
    ),
    stats: fields.array(
      fields.object({
        value: fields.text({
          label: "Chỉ số (vd: < 0.8s)",
          validation: { isRequired: true },
        }),
        label: fields.text({
          label: "Mô tả ngắn",
          validation: { isRequired: true },
        }),
      }),
      {
        label: "Các chỉ số cam kết nổi bật",
        itemLabel: (props) =>
          `${props.fields.value.value || "Chỉ số"} — ${props.fields.label.value || ""}`,
      }
    ),
  },
});

export const redirectsSingleton = singleton({
  label: "Chuyển hướng URL (Redirects 301)",
  path: "content/settings/redirects",
  format: { data: "json" },
  schema: {
    rules: fields.array(
      fields.object({
        source: fields.text({
          label: "Đường dẫn cũ (bắt đầu bằng /, vd: /blog-cu)",
          validation: { isRequired: true },
        }),
        destination: fields.text({
          label: "Đường dẫn mới (vd: /tin-tuc/bai-moi)",
          validation: { isRequired: true },
        }),
        permanent: fields.checkbox({
          label: "Chuyển hướng vĩnh viễn (301/308)",
          defaultValue: true,
        }),
      }),
      {
        label: "Danh sách quy tắc chuyển hướng",
        itemLabel: (props) =>
          `${props.fields.source.value || "/..."} -> ${props.fields.destination.value || "/..."}`,
      }
    ),
  },
});

export const aboutPageSingleton = singleton({
  label: "Trang Giới thiệu (/gioi-thieu)",
  path: "content/pages/about",
  format: { data: "json" },
  schema: {
    title: fields.text({ label: "Tiêu đề trang", validation: { isRequired: true } }),
    subtitle: fields.text({
      label: "Mô tả dẫn nhập",
      multiline: true,
      validation: { isRequired: true },
    }),
    storyHeading: fields.text({
      label: "Tiêu đề câu chuyện thương hiệu",
      validation: { isRequired: true },
    }),
    storyParagraphs: fields.array(
      fields.text({ label: "Đoạn văn", multiline: true, validation: { isRequired: true } }),
      { label: "Nội dung câu chuyện" }
    ),
    pillars: fields.array(
      fields.object({
        title: fields.text({ label: "Tên trụ cột", validation: { isRequired: true } }),
        description: fields.text({
          label: "Mô tả chi tiết",
          multiline: true,
          validation: { isRequired: true },
        }),
      }),
      {
        label: "Giá trị cốt lõi & Năng lực triển khai",
        itemLabel: (props) => props.fields.title.value || "Trụ cột",
      }
    ),
    seoTitle: fields.text({ label: "Tiêu đề SEO", validation: { isRequired: true } }),
    seoDescription: fields.text({
      label: "Mô tả SEO",
      multiline: true,
      validation: { isRequired: true },
    }),
  },
});

export const faqPageSingleton = singleton({
  label: "Trang Câu hỏi thường gặp (/faq)",
  path: "content/pages/faq",
  format: { data: "json" },
  schema: {
    title: fields.text({ label: "Tiêu đề trang", validation: { isRequired: true } }),
    subtitle: fields.text({
      label: "Mô tả ngắn",
      multiline: true,
      validation: { isRequired: true },
    }),
    seoTitle: fields.text({ label: "Tiêu đề SEO", validation: { isRequired: true } }),
    seoDescription: fields.text({
      label: "Mô tả SEO",
      multiline: true,
      validation: { isRequired: true },
    }),
    items: fields.array(
      fields.object({
        category: fields.text({ label: "Nhóm câu hỏi", validation: { isRequired: true } }),
        question: fields.text({ label: "Câu hỏi", validation: { isRequired: true } }),
        answer: fields.text({
          label: "Câu trả lời",
          multiline: true,
          validation: { isRequired: true },
        }),
      }),
      {
        label: "Danh sách câu hỏi thường gặp",
        itemLabel: (props) => props.fields.question.value || "Câu hỏi",
      }
    ),
  },
});

export const pricingPageSingleton = singleton({
  label: "Trang Bảng giá (/bang-gia)",
  path: "content/pages/pricing",
  format: { data: "json" },
  schema: {
    title: fields.text({ label: "Tiêu đề trang", validation: { isRequired: true } }),
    subtitle: fields.text({
      label: "Mô tả dẫn nhập",
      multiline: true,
      validation: { isRequired: true },
    }),
    seoTitle: fields.text({ label: "Tiêu đề SEO", validation: { isRequired: true } }),
    seoDescription: fields.text({
      label: "Mô tả SEO",
      multiline: true,
      validation: { isRequired: true },
    }),
    assuranceItems: fields.array(
      fields.text({ label: "Cam kết nổi bật", validation: { isRequired: true } }),
      { label: "Thanh cam kết giá trị" }
    ),
    tiers: fields.array(
      fields.object({
        code: fields.text({ label: "Mã gói (vd: BASIC)", validation: { isRequired: true } }),
        name: fields.text({ label: "Tên gói", validation: { isRequired: true } }),
        price: fields.text({ label: "Giá hiển thị (vd: 4.500.000)", validation: { isRequired: true } }),
        unit: fields.text({ label: "Đơn vị (vd: đ hoặc để trống)" }),
        subtitle: fields.text({ label: "Đối tượng phù hợp", validation: { isRequired: true } }),
        description: fields.text({
          label: "Mô tả ngắn",
          multiline: true,
          validation: { isRequired: true },
        }),
        features: fields.array(
          fields.text({ label: "Quyền lợi / Tính năng", validation: { isRequired: true } }),
          { label: "Danh sách tính năng" }
        ),
        ctaLabel: fields.text({ label: "Chữ trên nút CTA", validation: { isRequired: true } }),
        zaloMessage: fields.text({ label: "Nội dung nhắn Zalo sẵn", validation: { isRequired: true } }),
        highlighted: fields.checkbox({ label: "Nổi bật (viền xanh)", defaultValue: false }),
        darkCard: fields.checkbox({ label: "Giao diện nền tối", defaultValue: false }),
        badge: fields.text({ label: "Nhãn góc phải (vd: Phổ Biến Nhất)" }),
      }),
      {
        label: "Các gói dịch vụ",
        itemLabel: (props) =>
          `${props.fields.code.value || ""} — ${props.fields.name.value || "Gói"} (${props.fields.price.value || ""})`,
      }
    ),
    comparisonRows: fields.array(
      fields.object({
        feature: fields.text({ label: "Hạng mục tính năng", validation: { isRequired: true } }),
        basic: fields.text({ label: "Gói Basic", validation: { isRequired: true } }),
        professional: fields.text({ label: "Gói Professional", validation: { isRequired: true } }),
        enterprise: fields.text({ label: "Gói Enterprise", validation: { isRequired: true } }),
        custom: fields.text({ label: "Gói Custom", validation: { isRequired: true } }),
      }),
      {
        label: "Bảng so sánh chi tiết tính năng",
        itemLabel: (props) => props.fields.feature.value || "Hạng mục",
      }
    ),
  },
});

export const privacyPageSingleton = singleton({
  label: "Chính sách bảo mật (/chinh-sach-bao-mat)",
  path: "content/pages/privacy",
  format: { contentField: "content" },
  schema: {
    title: fields.text({ label: "Tiêu đề trang", validation: { isRequired: true } }),
    updatedAt: fields.text({ label: "Ngày cập nhật (YYYY-MM-DD)", validation: { isRequired: true } }),
    seoTitle: fields.text({ label: "Tiêu đề SEO", validation: { isRequired: true } }),
    seoDescription: fields.text({
      label: "Mô tả SEO",
      multiline: true,
      validation: { isRequired: true },
    }),
    content: fields.mdx({ label: "Nội dung chi tiết", extension: "mdx" }),
  },
});

export const paymentTermsPageSingleton = singleton({
  label: "Quy định thanh toán & bàn giao",
  path: "content/pages/payment-terms",
  format: { contentField: "content" },
  schema: {
    title: fields.text({ label: "Tiêu đề trang", validation: { isRequired: true } }),
    updatedAt: fields.text({ label: "Ngày cập nhật (YYYY-MM-DD)", validation: { isRequired: true } }),
    seoTitle: fields.text({ label: "Tiêu đề SEO", validation: { isRequired: true } }),
    seoDescription: fields.text({
      label: "Mô tả SEO",
      multiline: true,
      validation: { isRequired: true },
    }),
    content: fields.mdx({ label: "Nội dung chi tiết", extension: "mdx" }),
  },
});

export const servicesCollection = collection({
  label: "Dịch vụ & Giải pháp (7 trụ cột)",
  slugField: "title",
  path: "content/services/*",
  format: { data: "json" },
  schema: {
    title: fields.slug({ name: { label: "Tên dịch vụ" } }),
    order: fields.integer({ label: "Thứ tự hiển thị", defaultValue: 1 }),
    eyebrow: fields.text({ label: "Nhãn phân loại (Eyebrow)", validation: { isRequired: true } }),
    shortDesc: fields.text({
      label: "Mô tả ngắn",
      multiline: true,
      validation: { isRequired: true },
    }),
    icon: fields.select({
      label: "Biểu tượng",
      defaultValue: "globe",
      options: [
        { label: "Website / Globe", value: "globe" },
        { label: "Đặt lịch / Calendar", value: "calendar" },
        { label: "Đối soát / BarChart", value: "chart" },
        { label: "Sàn TMĐT / ShoppingBag", value: "bag" },
        { label: "Album / Images", value: "images" },
        { label: "Fanpage / Megaphone", value: "megaphone" },
        { label: "Telegram & Sheets / Bot", value: "bot" },
      ],
    }),
    deliveryTime: fields.text({ label: "Thời gian triển khai", validation: { isRequired: true } }),
    startingPrice: fields.text({ label: "Chi phí tham khảo", validation: { isRequired: true } }),
    featured: fields.checkbox({ label: "Nổi bật trên Trang chủ", defaultValue: true }),
    heroImage: fields.text({ label: "Đường dẫn ảnh minh họa (/images/...)", validation: { isRequired: true } }),
    demoVideoUrl: fields.text({ label: "Link Video Demo (YouTube/Loom/MP4 - tùy chọn)" }),
    ogImage: fields.text({ label: "Ảnh OpenGraph riêng (/images/... - tùy chọn)" }),
    seoTitle: fields.text({ label: "Tiêu đề SEO", validation: { isRequired: true } }),
    seoDescription: fields.text({
      label: "Mô tả SEO",
      multiline: true,
      validation: { isRequired: true },
    }),
    problems: fields.array(
      fields.text({ label: "Vấn đề khách hàng gặp phải", validation: { isRequired: true } }),
      { label: "Bài toán giải quyết" }
    ),
    deliverables: fields.array(
      fields.text({ label: "Hạng mục bàn giao", validation: { isRequired: true } }),
      { label: "Đầu ra & Tính năng bàn giao" }
    ),
    workflowSteps: fields.array(
      fields.object({
        step: fields.text({ label: "Bước", validation: { isRequired: true } }),
        title: fields.text({ label: "Tiêu đề bước", validation: { isRequired: true } }),
        detail: fields.text({ label: "Chi tiết thực hiện", multiline: true, validation: { isRequired: true } }),
      }),
      {
        label: "Quy trình triển khai",
        itemLabel: (props) => `${props.fields.step.value || ""} — ${props.fields.title.value || ""}`,
      }
    ),
    faqs: fields.array(
      fields.object({
        question: fields.text({ label: "Câu hỏi", validation: { isRequired: true } }),
        answer: fields.text({ label: "Trả lời", multiline: true, validation: { isRequired: true } }),
      }),
      {
        label: "FAQ riêng của dịch vụ",
        itemLabel: (props) => props.fields.question.value || "Câu hỏi",
      }
    ),
  },
});

export const templatesCollection = collection({
  label: "Kho Mẫu Website & Demo",
  slugField: "name",
  path: "content/templates/*",
  format: { data: "json" },
  schema: {
    name: fields.slug({ name: { label: "Tên mẫu / sản phẩm demo" } }),
    serviceSlug: fields.text({
      label: "Slug dịch vụ liên kết (vd: thiet-ke-website-landing-page)",
      validation: { isRequired: true },
    }),
    industry: fields.select({
      label: "Nhóm ngành nghề",
      defaultValue: "local",
      options: [
        { label: "Kinh Doanh Địa Phương", value: "local" },
        { label: "Bán Hàng 1-Click", value: "ecom" },
        { label: "Giáo Dục & Đào Tạo", value: "education" },
        { label: "Bất Động Sản", value: "realestate" },
        { label: "Doanh Nghiệp", value: "corporate" },
        { label: "Tin Tức & Media", value: "media" },
        { label: "Automation & Mini App", value: "automation" },
      ],
    }),
    industryName: fields.text({ label: "Tên hiển thị nhóm ngành", validation: { isRequired: true } }),
    badge: fields.text({ label: "Huy hiệu (vd: Tốc độ 99, Bán chạy)", validation: { isRequired: true } }),
    desc: fields.text({ label: "Mô tả ngắn", multiline: true, validation: { isRequired: true } }),
    image: fields.text({ label: "Đường dẫn ảnh thumbnail (/images/...)", validation: { isRequired: true } }),
    demoUrl: fields.text({ label: "Link xem demo trực tiếp (tùy chọn)" }),
    demoVideoUrl: fields.text({ label: "Link Video Demo (YouTube/Loom/MP4 - tùy chọn)" }),
    deliveryTime: fields.text({ label: "Thời gian hoàn thiện", defaultValue: "2 - 3 ngày" }),
    featured: fields.checkbox({ label: "Hiển thị ở Trang chủ", defaultValue: false }),
    tags: fields.array(fields.text({ label: "Tag tính năng" }), { label: "Tags tính năng nổi bật" }),
    highlights: fields.array(fields.text({ label: "Điểm nổi bật" }), { label: "Chi tiết nổi bật khi mở modal" }),
  },
});

export const testimonialsCollection = collection({
  label: "Đánh giá khách hàng",
  slugField: "author",
  path: "content/testimonials/*",
  format: { data: "json" },
  schema: {
    author: fields.slug({ name: { label: "Tên khách hàng" } }),
    role: fields.text({ label: "Chức vụ / Mô hình", validation: { isRequired: true } }),
    company: fields.text({ label: "Thương hiệu / Đơn vị", validation: { isRequired: true } }),
    serviceTag: fields.text({ label: "Dịch vụ đã triển khai", validation: { isRequired: true } }),
    metric: fields.text({ label: "Kết quả nổi bật (vd: +280% đơn Zalo)", validation: { isRequired: true } }),
    quote: fields.text({ label: "Nội dung đánh giá", multiline: true, validation: { isRequired: true } }),
    projectImage: fields.text({ label: "Ảnh dự án minh họa (/images/studio/...)" }),
    projectName: fields.text({ label: "Tên dự án hiển thị trên ảnh" }),
    projectSummary: fields.text({ label: "Mô tả ngắn dự án trên ảnh" }),
    featured: fields.checkbox({ label: "Hiển thị nổi bật", defaultValue: true }),
  },
});

export const categoriesCollection = collection({
  label: "Chuyên mục bài viết",
  slugField: "name",
  path: "content/categories/*",
  format: { data: "json" },
  schema: {
    name: fields.slug({ name: { label: "Tên chuyên mục" } }),
    description: fields.text({ label: "Mô tả chuyên mục", multiline: true }),
  },
});

export const postsCollection = collection({
  label: "Bài viết Blog SEO",
  slugField: "title",
  path: "content/posts/*",
  format: { contentField: "content" },
  schema: {
    title: fields.slug({ name: { label: "Tiêu đề bài viết" } }),
    excerpt: fields.text({
      label: "Tóm tắt ngắn (Excerpt)",
      multiline: true,
      validation: { isRequired: true, length: { max: 320 } },
    }),
    category: fields.relationship({
      label: "Chuyên mục",
      collection: "categories",
      validation: { isRequired: true },
    }),
    publishedAt: fields.date({
      label: "Ngày xuất bản",
      validation: { isRequired: true },
    }),
    draft: fields.checkbox({
      label: "Lưu nháp (chưa hiển thị công khai)",
      defaultValue: false,
    }),
    featured: fields.checkbox({
      label: "Bài viết nổi bật trên Trang chủ",
      defaultValue: false,
    }),
    coverImage: fields.text({
      label: "Ảnh đại diện (/images/posts/...)",
      validation: { isRequired: true },
    }),
    ogImage: fields.text({
      label: "Ảnh OpenGraph riêng (tùy chọn)",
    }),
    focusKeyword: fields.text({
      label: "Từ khóa SEO chính",
      validation: { isRequired: true },
    }),
    seoTitle: fields.text({
      label: "Tiêu đề SEO (Meta Title)",
      validation: { isRequired: true, length: { max: 90 } },
    }),
    seoDescription: fields.text({
      label: "Mô tả SEO (Meta Description)",
      multiline: true,
      validation: { isRequired: true, length: { max: 200 } },
    }),
    content: fields.mdx({
      label: "Nội dung bài viết (MDX)",
      extension: "mdx",
    }),
  },
});
