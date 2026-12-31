import { defineConfig } from "tinacms";

const branch =
  process.env.BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

const pageHeroFields = [
  { type: "string" as const, name: "eyebrow", label: "Eyebrow Text" },
  { type: "string" as const, name: "h1", label: "Heading (HTML supported)" },
  {
    type: "string" as const,
    name: "leadParagraph",
    label: "Lead Paragraph",
    ui: { component: "textarea" },
  },
];

const meetingTimeFields = [
  { type: "string" as const, name: "day", label: "Day" },
  { type: "string" as const, name: "time", label: "Time" },
  { type: "string" as const, name: "meta", label: "Service Type" },
];

const photoCardFields = [
  { type: "image" as const, name: "image", label: "Photo" },
  { type: "string" as const, name: "title", label: "Title" },
  { type: "string" as const, name: "text", label: "Text" },
  { type: "string" as const, name: "ctaLabel", label: "Button Label" },
  { type: "string" as const, name: "href", label: "Link (page such as /watch, or a full web address)" },
];

const socialLinkFields = [
  { type: "string" as const, name: "name", label: "Platform Name" },
  { type: "string" as const, name: "link", label: "URL" },
  { type: "string" as const, name: "iconClass", label: "Icon Class" },
];

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.TINA_PUBLIC_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "post",
        label: "Posts",
        path: "content/posts",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
        ui: {
          router: ({ document }) => `/demo/blog/${document._sys.filename}`,
        },
      },
      {
        name: "siteData",
        label: "Site Data",
        path: "content",
        format: "json",
        match: {
          include: "data",
        },
        ui: {
          global: true,
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ── HOME PAGE ──────────────────────────────────────────────
          {
            type: "object",
            name: "home",
            label: "Home Page",
            fields: [
              { type: "image", name: "heroImg", label: "Hero Image" },
              {
                type: "object",
                name: "pageHero",
                label: "Page Hero",
                fields: pageHeroFields,
              },
              {
                type: "object",
                name: "nextSteps",
                label: "Next Step Cards",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title ?? "Card" }) },
                fields: photoCardFields,
              },
            ],
          },

          // ── VISIT PAGE ─────────────────────────────────────────────
          {
            type: "object",
            name: "visit",
            label: "Visit Page",
            fields: [
              {
                type: "object",
                name: "pageHero",
                label: "Page Hero",
                fields: pageHeroFields,
              },
              {
                type: "object",
                name: "steps",
                label: "Steps",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.heading ?? "Step" }) },
                fields: [
                  { type: "string", name: "heading", label: "Heading" },
                  { type: "string", name: "paragraph", label: "Paragraph", ui: { component: "textarea" } },
                ],
              },
              {
                type: "object",
                name: "faqs",
                label: "Questions",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.question ?? "Question" }) },
                fields: [
                  { type: "string", name: "question", label: "Question" },
                  { type: "string", name: "heading", label: "Short Answer" },
                  { type: "string", name: "answer", label: "Answer", ui: { component: "textarea" } },
                ],
              },
            ],
          },

          // ── LOCATIONS PAGE ─────────────────────────────────────────
          {
            type: "object",
            name: "locations",
            label: "Locations Page",
            fields: [
              {
                type: "object",
                name: "pageHero",
                label: "Page Hero",
                fields: pageHeroFields,
              },
              {
                type: "object",
                name: "onlineMessage",
                label: "Online Section",
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "leadParagraph", label: "Lead Paragraph", ui: { component: "textarea" } },
                ],
              },
            ],
          },

          // ── ABOUT PAGE ─────────────────────────────────────────────
          {
            type: "object",
            name: "about",
            label: "About Page",
            fields: [
              { type: "image", name: "photo", label: "Our Heart Photo" },
              {
                type: "object",
                name: "nextSteps",
                label: "Next Step Cards",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title ?? "Card" }) },
                fields: photoCardFields,
              },
              {
                type: "object",
                name: "mission",
                label: "Mission & Vision",
                fields: [
                  { type: "string", name: "eyebrow", label: "Eyebrow" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "lines",
                    label: "Mission Lines (first letters spell the acronym)",
                    list: true,
                    ui: { itemProps: (item) => ({ label: item?.keyword ?? "Line" }) },
                    fields: [
                      { type: "string", name: "keyword", label: "Key Word (e.g. Win)" },
                      { type: "string", name: "rest", label: "Rest of the Line" },
                    ],
                  },
                  { type: "string", name: "vision", label: "Vision Statement (shows when set)", ui: { component: "textarea" } },
                ],
              },
              { type: "string", name: "motto", label: "Closing Motto" },
              {
                type: "object",
                name: "pageHero",
                label: "Page Hero",
                fields: pageHeroFields,
              },
              {
                type: "object",
                name: "body",
                label: "Body Sections",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.eyebrow ?? "Section" }),
                },
                fields: [
                  { type: "image", name: "photo", label: "Photo" },
                  { type: "string", name: "eyebrow", label: "Eyebrow" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "leadParagraph",
                    label: "Lead Paragraph",
                    ui: { component: "textarea" },
                  },
                  {
                    type: "string",
                    name: "beliefs",
                    label: "Belief Pills",
                    list: true,
                  },
                  {
                    type: "object",
                    name: "steps",
                    label: "Steps",
                    list: true,
                    ui: {
                      itemProps: (item) => ({ label: item?.heading ?? "Step" }),
                    },
                    fields: [
                      { type: "string", name: "heading", label: "Heading" },
                      {
                        type: "string",
                        name: "paragraph",
                        label: "Paragraph",
                        ui: { component: "textarea" },
                      },
                    ],
                  },
                  {
                    type: "object",
                    name: "cta",
                    label: "Call to Action",
                    fields: [
                      { type: "string", name: "label", label: "Button Label" },
                      { type: "string", name: "href", label: "URL" },
                    ],
                  },
                ],
              },
            ],
          },

          // ── EVENTS PAGE ────────────────────────────────────────────
          {
            type: "object",
            name: "events",
            label: "Events Page",
            fields: [
              {
                type: "object",
                name: "pageHero",
                label: "Page Hero",
                fields: pageHeroFields,
              },
              {
                type: "object",
                name: "items",
                label: "Events",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.title ?? "Event" }),
                },
                fields: [
                  { type: "string", name: "title", label: "Event Title" },
                  {
                    type: "string",
                    name: "campus",
                    label: "Campus",
                    options: [
                      { value: "all", label: "All campuses" },
                      { value: "charlottetown", label: "Charlottetown" },
                      { value: "halifax", label: "Halifax" },
                      { value: "vancouver", label: "Vancouver" },
                    ],
                  },
                  { type: "datetime", name: "date", label: "Date (first date, if it repeats)" },
                  { type: "datetime", name: "endDate", label: "End Date (only for multi-day events)" },
                  { type: "string", name: "time", label: "Time (e.g. 7:00 PM)" },
                  {
                    type: "string",
                    name: "repeat",
                    label: "Repeats",
                    options: [
                      { value: "none", label: "Does not repeat" },
                      { value: "weekly", label: "Every week" },
                      { value: "monthly", label: "Every month (same weekday, e.g. first Friday)" },
                    ],
                  },
                  { type: "datetime", name: "repeatUntil", label: "Repeat Until (optional)" },
                  {
                    type: "object",
                    name: "skipDates",
                    label: "Cancelled Dates (for repeating events)",
                    list: true,
                    ui: { itemProps: (item) => ({ label: item?.date ? String(item.date).slice(0, 10) : "Date" }) },
                    fields: [{ type: "datetime", name: "date", label: "Date" }],
                  },
                  { type: "string", name: "location", label: "Location" },
                  { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
                  { type: "image", name: "image", label: "Photo (optional)" },
                  { type: "string", name: "link", label: "Details Link (optional)" },
                ],
              },
            ],
          },

          // ── CAMPUSES (top bar, footer, location pages, service times) ──
          {
            type: "object",
            name: "campuses",
            label: "Campuses",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.name ?? "Campus" }) },
            fields: [
              { type: "string", name: "slug", label: "Web address (e.g. halifax)" },
              { type: "string", name: "name", label: "Campus Name" },
              { type: "string", name: "province", label: "Province" },
              { type: "string", name: "address", label: "Street Address" },
              { type: "string", name: "mapUrl", label: "Map Link (optional)" },
              { type: "string", name: "instagram", label: "Instagram Link" },
              { type: "image", name: "image", label: "Main Photo" },
              { type: "string", name: "intro", label: "Introduction", ui: { component: "textarea" } },
              {
                type: "object",
                name: "services",
                label: "Service Times",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.day ? `${item.day} · ${item.time}` : "Time" }) },
                fields: meetingTimeFields,
              },
              {
                type: "object",
                name: "cancelledDates",
                label: "No Service On (holidays, cancellations)",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.date ? String(item.date).slice(0, 10) : "Date" }) },
                fields: [{ type: "datetime", name: "date", label: "Date" }],
              },
              {
                type: "object",
                name: "nextSteps",
                label: "Next Step Cards",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title ?? "Card" }) },
                fields: photoCardFields,
              },
            ],
          },

          {
            type: "object",
            name: "social",
            label: "Footer Social Links",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.name ?? "Link" }) },
            fields: socialLinkFields,
          },

          { type: "string", name: "contactEmail", label: "Contact Email (footer)" },

          // ── WATCH PAGE ─────────────────────────────────────────────
          {
            type: "object",
            name: "watch",
            label: "Watch Page",
            fields: [
              {
                type: "object",
                name: "pageHero",
                label: "Page Hero",
                fields: pageHeroFields,
              },
              { type: "string", name: "channelId", label: "YouTube Channel ID (starts with UC)" },
            ],
          },

          // ── GIVE PAGE ──────────────────────────────────────────────
          {
            type: "object",
            name: "give",
            label: "Give Page",
            fields: [
              {
                type: "object",
                name: "pageHero",
                label: "Page Hero",
                fields: pageHeroFields,
              },
              { type: "string", name: "onlineUrl", label: "Online Giving Link (button shows when set)" },
              { type: "string", name: "etransferEmail", label: "e-Transfer Email (card shows when set)" },
              { type: "string", name: "email", label: "Giving Email" },
              { type: "string", name: "inPerson", label: "In Person Text", ui: { component: "textarea" } },
            ],
          },
        ],
      },
    ],
  },
});
