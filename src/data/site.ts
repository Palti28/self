/* All site content. Text can be a plain string (same in both languages)
   or { en: "...", id: "..." }; a missing "id" falls back to "en". */
export const SITE = {
  name: "Gorat Sinaga",
  domain: "paltigorat.com",
  email: "hello@paltigorat.com",
  location: "Jakarta, ID",
  timezone: "Asia/Jakarta",
  tzLabel: "WIB",
  current: { en: "Financial regulation", id: "Regulasi keuangan" },
  availability: {
    open: true,
    label: { en: "Available for projects", id: "Terbuka untuk proyek Q4" },
    short: { en: "Open", id: "Q4 buka" }
  },
  author: { initials: "GS", avatar: null },

  /* How many items the home page shows before "View all".
     The full lists live at /work and /archive. */
  featured: { work: 4, archive: 12 },

  /* Home "Selected work" ledger, in the order listed. Projects with a cover image get the
     large entry (image + facts); the others are shorter rows. */
  selected: ["currency", "myasn", "loka"],

  /* ImageKit: any URL on these hosts gets resized automatically (?tr=w-800 etc.)
     and a srcset. Add your custom CNAME here if you use one. */
  imagekit: { hosts: ["ik.imagekit.io"], widths: [480, 800, 1200, 1600] },

  /* Default share image (Open Graph / Twitter). 1200x630, absolute URL.
     Replace with a purpose-made card when you have one. */
  ogImage: "https://ik.imagekit.io/gorat/rohaworks/mysapk/image-cover.avif?tr=w-1200,h-630,fo-auto,f-jpg",

  heroSub: {
    en: "I also write frontend code. At DOKU, I built <strong>Currency</strong>, a shared design system for its payment products.",
    id: "<strong>Product designer dan frontend engineer.</strong> Saya merancang produk fintech beserta sistem komponen yang menjaganya tetap konsisten, lalu menulis kode yang merilisnya."
  },
  bio: [
    {
      en: "I work in financial regulation, where I review how licensed crypto asset platforms operate. That work changed how I look at a screen. It can become a record someone needs to check later.",
      id: "Kini saya bekerja di bidang regulasi keuangan, meninjau cara platform aset digital beroperasi. Ini mengubah cara saya mendesain: setiap layar juga merupakan catatan yang mungkin perlu diaudit seseorang."
    },
    {
      en: "I want someone who comes back to a form or status screen to see what’s on record and what still needs attention."
    }
  ],
  capabilities: [
    { name: { en: "Product Design", id: "Desain Produk" }, note: { en: "Research, user flows, and screen design through release", id: "Riset, alur, dan detail antarmuka hingga rilis" } },
    { name: "Design Systems", note: { en: "Shared styles, reusable components, and usage guidelines", id: "Token, API komponen, dokumentasi, tata kelola" } },
    { name: { en: "Frontend Development", id: "Arsitektur Frontend" }, note: { en: "Web interfaces in Vue and Astro, with reusable components and CSS", id: "CSS skala besar, Astro, pustaka komponen" } },
    { name: { en: "Regulatory Tech", id: "Teknologi Regulasi" }, note: { en: "Tools for reviewing records and tracking decisions", id: "Perangkat pengawasan dan UX yang siap kepatuhan" } }
  ],
  highlights: [
    { when: "DOKU", text: { en: "I spent four and a half years at DOKU as a product designer.", id: "Saya bekerja selama empat setengah tahun di DOKU sebagai desainer produk." } },
    { when: "BKN", text: { en: "I designed the web and Android screens for BKN’s civil service platform and built the web interface.", id: "Saya merancang layar web dan Android untuk platform ASN BKN dan membangun antarmuka webnya." } },
    { when: "Roha", text: { en: "I run Roha, a one-person studio for identity and web work.", id: "Menjalankan Roha, studio satu orang untuk identitas dan web." } }
  ],

  /* Projects. Each one gets a detail page at /work/<slug> (and /id/work/<slug>).
     Body blocks: p, h, quote, list, sep, img { width: text | wide | full }, pair.
     Images: set src (or image for the cover) to a URL. ratio is optional:
     "16/9", "1440/900" (pixel size), or leave it out to use the image's own shape. */
  projects: [
    {
      slug: "currency",
      title: "Currency",
      subtitle: { en: "Currency is DOKU’s shared design system, with reusable form fields that keep validation consistent across products." },
      category: "Design system",
      role: "Product designer, DOKU",
      year: "2023",
      date: "Mar 2023",
      tags: ["Figma", "Components", "Foundations"],
      ratio: "16/9", mockup: "system", image: "/work/currency/cover.webp",
      alt: "Currency, the DOKU design system: color ramps, buttons, form fields, toggles and status badges from the Figma library",
      link: [
        { label: "doku.com", href: "https://www.doku.com" },
        { label: "DOKU Wallet · Google Play", href: "https://play.google.com/store/search?q=doku%20wallet&c=apps&hl=id" }
      ],
      facts: [
        [{ en: "Role", id: "Peran" }, "Product designer"],
        [{ en: "Timeline", id: "Periode" }, { en: "2019 to 2023", id: "2019 hingga 2023" }],
        [{ en: "Scope", id: "Cakupan" }, "Foundations and 25 component families"],
        [{ en: "Tool", id: "Perangkat" }, "Figma, variants and styles"]
      ],
      /* Case study copy and images come from the DOKU Design System sheet (Figma library v1.0.0). */
      body: [
        { type: "p", text: { en: "At DOKU, I built Currency as a shared Figma library for checkout, dashboards, and merchant tools. I designed and documented components that could work across those products, from the Pay button to the fields in a merchant form." } },
        { type: "h", text: { en: "A stable Pay button during checkout" } },
        { type: "p", text: { en: "I specified that the Pay button should keep its width when it switches to Processing. The label changes while the payment is underway, and the layout around it stays in place." } },
        { type: "img", width: "wide", ratio: "2000/821", src: "/work/currency/buttons.webp", alt: "Primary, secondary, normal and text buttons in default, hover, pressed, disabled and loading states, with sizes and types", caption: "The button spec covers 216 variants across styles, sizes, states, and icon positions. The last column shows the loading state." },
        { type: "h", text: { en: "One field structure for validation" } },
        { type: "p", text: { en: "I gave every field a label, a control, and a helper line. When validation changes the field’s border and message, the message stays below the control. That gives people the same place to look for an error in checkout, onboarding, and settings." } },
        { type: "img", width: "wide", ratio: "2000/1052", src: "/work/currency/form.webp", alt: "Input fields in default, focus, filled, error, success, read only and disabled states, and input types", caption: "The phone number example shows a format error below the field. The spec covers seven states and seven field types, with 101 variants in all." },
        { type: "h", text: { en: "Foundations and component inventory" } },
        { type: "p", text: { en: "I built the components on shared styles for color, type, and elevation. I documented when to use each component next to its variants, so designers could make that choice without leaving the library." } },
        { type: "list", items: [
          "36 pages in Figma",
          "25 component families",
          "400+ variants across sets",
          "18 text styles",
          "7 elevation levels"
        ] },
        { type: "img", width: "wide", ratio: "2000/1005", src: "/work/currency/overview.webp", alt: "Overview of the DOKU Figma library: foundations, extras and the component index with variants per set", caption: "The library index includes brand foundations and extras such as a captcha, an email template, and a sample page." },
        { type: "h", text: { en: "Color" } },
        { type: "p", text: { en: "I used DOKU’s brand red for primary actions, with tosca and orange as supporting colors. I documented which shades to use for text, borders, and surfaces in the color roles table. Each ramp uses 50 as its base shade." } },
        { type: "img", width: "wide", ratio: "2000/1403", src: "/work/currency/color.webp", alt: "Red, tosca, orange and black color ramps with hex values, and the color roles table", caption: "The four ramps with hex values, and the role table that assigns colors to actions, text, states and borders." },
        { type: "h", text: { en: "Type" } },
        { type: "p", text: { en: "The library uses DIN Next LT Pro in three weights. Its narrow letterforms leave room for amounts and account numbers in dense dashboards. Line heights follow a 4 px grid." } },
        { type: "img", width: "wide", ratio: "2000/1355", src: "/work/currency/type.webp", alt: "Type scale from Title/H1 48/72 down to Caption/S 10/12, with regular, medium and bold weights", caption: "Shown in Barlow, the closest web-available match to DIN Next LT Pro." },
        { type: "h", text: { en: "Elevation" } },
        { type: "p", text: { en: "I defined seven shadow styles to show how surfaces sit on top of each other. Inputs get a slight lift, and modals use the widest shadow." } },
        { type: "img", width: "wide", ratio: "2000/624", src: "/work/currency/elevation.webp", alt: "Seven shadow styles from Shadow/xs to Shadow/3xl", caption: "Cards use sm, popovers lg, modals 3xl." },
        { type: "h", text: { en: "Selection" } },
        { type: "p", text: { en: "The guidelines use checkboxes for multiple choices, radio buttons for a single choice, and toggles for settings that apply immediately. All three share the same red active fill and disabled gray." } },
        { type: "img", width: "wide", ratio: "2000/912", src: "/work/currency/selection.webp", alt: "Checkbox, radio and toggle states, and examples of each in use", caption: "Checkbox 32, radio 8 and toggle 3 variants." },
        { type: "h", text: { en: "Feedback" } },
        { type: "p", text: { en: "I documented four status styles for success, warning, error, and neutral messages. A badge labels a record, a toast reports what just happened, and a confirmation modal pauses the flow before an irreversible action." } },
        { type: "img", width: "wide", ratio: "2000/1180", src: "/work/currency/feedback.webp", alt: "Status badges, inline and flag toasts, and a confirmation modal", caption: "Badge 4, toast 12 and modal 12 variants." },
        { type: "h", text: { en: "Tabs, table and cards" } },
        { type: "p", text: { en: "The merchant dashboard uses tabs, tables, and cards. I documented ten table cell types so designers could assemble a new report from the columns it needed." } },
        { type: "img", width: "wide", ratio: "2000/1482", src: "/work/currency/data.webp", alt: "Default and pill tabs, a transactions table built from cell types, and dashboard cards", caption: "Tabs 5, table cells 10 and cards 5 variants." },
        { type: "h", text: { en: "Where the library is used" } },
        { type: "p", text: { en: "DOKU used the library across checkout, the merchant dashboard, and internal tools. The shared styles give those Figma files a common reference for values such as the base brand red and medium body text." } }
      ]
    },
    {
      slug: "myasn",
      title: "MyASN BKN",
      subtitle: { en: "For BKN’s civil service platform, I designed screens that keep personnel records readable even when some fields are missing." },
      category: { en: "Public sector product", id: "Produk sektor publik" },
      role: "UIX Engineer",
      year: "2022",
      date: { en: "Aug 2022", id: "Agu 2022" },
      tags: ["Web", "Android", "Gov"],
      ratio: "16/9", mockup: "mobile", image: "/work/myasn/cover.webp",
      alt: "MyASN design system: approval status cards, buttons, a submission stepper and e-Lapkin rating badges",
      link: { label: "MyASN · Google Play", href: "https://play.google.com/store/apps/details?id=com.nudi.bkn.sapk&hl=id" },
      /* Facts for the lead entry on the home page. Figures come from the case study below. */
      lead: [
        ["Role", "UIX Engineer"],
        ["Scope", "100+ web screens in Vue, plus Android design specs"],
        ["Platform", "Web, Android"],
        ["Google Play", { text: "5M+ installs", href: "https://play.google.com/store/apps/details?id=com.nudi.bkn.sapk&hl=id" }]
      ],
      facts: [
        [{ en: "Role", id: "Peran" }, "UIX Engineer"],
        [{ en: "Client", id: "Klien" }, "BKN"],
        ["Platform", "Web, Android"],
        [{ en: "Tools", id: "Perangkat" }, "Figma, Vue.js"]
      ],
      body: [
        { type: "p", text: { en: "I designed MyASN for web and Android, built the web screens in Vue, and wrote the design specs for Android. The APIs were hard to change, so I designed for the data they could actually return, including incomplete records and slow responses." } },
        { type: "p", text: { en: "MyASN is the personnel platform for Indonesia’s 4.4 million civil servants. BKN, the national civil service agency, uses it to give them access to their records, document submissions, and performance reports." } },
        { type: "h", text: { en: "Slow responses, missing fields, and upload errors" } },
        { type: "p", text: { en: "I specified loading, empty, and error states alongside screens with complete data. A loading state shows that the app is still waiting for a response. If only part of a record comes back, the screen can show the values it has and mark the missing ones in place." } },
        { type: "img", width: "wide", ratio: "2000/2374", src: "/work/myasn/data.webp", alt: "Key value record, e-Lapkin score sheet, approval table, document list, news and category tiles", caption: "In the personnel record at the top left, a dash marks the missing civil service appointment number while the rest of the record stays readable." },
        { type: "p", text: { en: "For an invalid upload, I kept the message on the upload field itself. In the example below, it says the file format is wrong and tells the user where to tap to choose another file." } },
        { type: "img", width: "wide", ratio: "2000/1474", src: "/work/myasn/controls.webp", alt: "Buttons on white and on blue, form fields, filter and sort controls, and an upload field with a validation error", caption: "The controls spec shows the upload error at the lower left. Standard controls are 40 px high with a 6 px radius and a 3 px focus ring." },
        { type: "h", text: { en: "Web implementation and Android specs" } },
        { type: "p", text: { en: "I designed 14 features, including profile updates, document submission, and performance records. I designed and built more than 100 web screens in Vue and prepared design specifications for Android. I reviewed the work with the frontend and backend teams every two weeks to check how the screens worked with the available data." } },
        { type: "img", width: "wide", src: "https://ik.imagekit.io/gorat/rohaworks/mysapk/image-(1).avif", alt: "MyASN BKN dashboard and profile screens for Indonesian civil servants", caption: "The MyASN dashboard and personnel profile." },
        { type: "pair", items: [{ src: "https://ik.imagekit.io/gorat/rohaworks/mysapk/image-(2).avif", alt: "MyASN BKN document submission and update data screens" }, { src: "https://ik.imagekit.io/gorat/rohaworks/mysapk/image-(3).avif", alt: "MyASN BKN competency, performance and grade point screens" }], caption: "Document submission and record updates on the left, competency and performance records on the right." },
        { type: "h", text: { en: "A shared layout for web screens" } },
        { type: "p", text: { en: "I reused the same layout and Vue components across services. On desktop, the blue header holds the user’s name and the page title. The content changes inside the white card, with the menu in the same spot on the left." } },
        { type: "img", width: "wide", ratio: "2000/1397", src: "/work/myasn/shell.webp", alt: "MyASN app shell: top bar, profile block, title and breadcrumb on the blue band, navigation rail and the overlapping content card", caption: "Rail 280 px, content 826 px, a 350 px blue band and a card that overlaps it by 170 px." },
        { type: "h", text: { en: "Color" } },
        { type: "p", text: { en: "The color spec pairs the brand blue with neutrals for text and surfaces. Approval states, performance ratings, and charts have their own color sets." } },
        { type: "img", width: "wide", ratio: "2000/1288", src: "/work/myasn/color.webp", alt: "MyASN blue and neutral scales, approval status colors, e-Lapkin rating colors and chart colors", caption: "Brand #3085FF, page #F4F7FB, text #3A3E40." },
        { type: "h", text: { en: "Type" } },
        { type: "p", text: { en: "I used bold titles on the blue header and semibold for the values people come to check. Regular-weight labels sit next to those values, and small caps group sections." } },
        { type: "img", width: "wide", ratio: "2000/1205", src: "/work/myasn/type.webp", alt: "Proxima Nova type scale from the 30/36 page title down to the 12/16 caption", caption: "Proxima Nova, shown here in Figtree, the closest web-available match." },
        { type: "h", text: { en: "Navigation" } },
        { type: "p", text: { en: "I used the left rail to move between services and tabs to move between sections of a record. A list inside the card switches categories, and a step indicator shows where someone is in a submission." } },
        { type: "img", width: "wide", ratio: "2000/1571", src: "/work/myasn/navigation.webp", alt: "Navigation rail, category list, three-step stepper, tabs on the blue band and mobile pagination", caption: "Rail, tabs, category list and stepper." },
        { type: "h", text: { en: "Approval and rating statuses" } },
        { type: "p", text: { en: "I used the same color and label for each approval state in the summary and in individual rows. Rejected and finished rows have less visual weight so open items are easier to spot." } },
        { type: "img", width: "wide", ratio: "2000/1080", src: "/work/myasn/status.webp", alt: "Approval summary cards, approval and rating badges, news categories and notification items", caption: "Menunggu paraf, Menunggu persetujuan, Disetujui and Ditolak, and five rating levels." },
        { type: "h", text: { en: "Competency and performance charts" } },
        { type: "p", text: { en: "The radar chart compares nine competencies against the target for a civil servant’s unit. The nine-box grid shows where they sit on two axes, performance and potential." } },
        { type: "img", width: "wide", ratio: "2000/1823", src: "/work/myasn/charts.webp", alt: "Competency radar chart against the unit target, and a nine-box grid of performance and potential", caption: "Both charts show example values." },
        { type: "h", text: { en: "Web and Android screens" } },
        { type: "img", width: "wide", ratio: "2000/2544", src: "/work/myasn/screens.webp", alt: "Ten MyASN desktop screens at 1440 px and the mobile notification screen at 360 px", caption: "Ten desktop screens and one mobile screen. Mobile keeps the blue band and the overlapping card, and folds the rail into a menu button." },
        { type: "img", width: "wide", src: "https://ik.imagekit.io/gorat/rohaworks/mysapk/image-(4).avif", alt: "MyASN BKN Kartu PNS Elektronik and notification screens on web and Android", caption: "The electronic civil servant ID card and notifications on web and Android." },
        { type: "h", text: { en: "Android installs" } },
        { type: "p", text: { en: "The Android app reached 5M+ installs on Google Play." } }
      ]
    },
    {
      slug: "loka",
      title: "Loka",
      subtitle: { en: "I designed Loka, a food delivery app that shows when it’s looking for a driver and lets customers cancel while the search is still underway." },
      category: "Mobile app",
      role: "Product designer",
      year: "2026",
      tags: ["Mobile", "Delivery", "Figma"],
      ratio: "16/9", mockup: "mobile", image: "/work/loka/cover.webp",
      alt: "Loka food delivery app: the home, tracking and cart screens on an orange background",
      link: null,
      facts: [
        [{ en: "Role", id: "Peran" }, "Product designer"],
        [{ en: "Type", id: "Jenis" }, "Food delivery app"],
        [{ en: "Scope", id: "Cakupan" }, "From search to delivery tracking"],
        [{ en: "Tool", id: "Perangkat" }, "Figma"]
      ],
      body: [
        { type: "p", text: { en: "I designed Loka’s ordering and tracking screens in Figma. After checkout, I wanted customers to know what the app was doing and what they could do while they waited." } },
        { type: "h", text: { en: "Waiting for a driver" } },
        { type: "p", text: { en: "I put Mencari Driver (Searching for a driver) in the sheet below the map so customers can tell the app is still looking for a nearby driver. I kept Batalkan Pesanan (Cancel order) in that same sheet while the search is underway, so customers can act from the screen where they’re waiting." } },
        { type: "img", width: "wide", ratio: "1784/972", src: "/work/loka/tracking.webp", alt: "Four map screens showing the steps from searching for a driver to the driver on the way", caption: "Cancel order is visible on the first screen. The next three show the driver heading to the restaurant, the food being prepared, and the driver on the way to the customer." },
        { type: "p", text: { en: "Once the app finds a driver, the same sheet shows what’s happening now. Customers can pull it up to see pickup and drop-off details or to call or message the driver." } },
        { type: "img", width: "wide", ratio: "1362/1451", src: "/work/loka/delivery.webp", alt: "Expanded tracking sheet with driver details, the full order status list, and the rating screen", caption: "The expanded tracking sheet, order status history, and rating screen." },
        { type: "h", text: { en: "Permissions" } },
        { type: "p", text: { en: "I gave location and notifications separate prompts so each could explain why the app asks. Customers can skip notifications with Nanti saja (Maybe later)." } },
        { type: "img", width: "wide", ratio: "940/972", src: "/work/loka/permission.webp", alt: "Location and notification permission screens, each with an illustration, one sentence of explanation and a single button", caption: "Location and notification permissions, one per screen." },
        { type: "h", text: { en: "Home" } },
        { type: "p", text: { en: "I put active order cards near the top of Home so customers can check progress when they come back to the app." } },
        { type: "img", width: "wide", ratio: "940/1848", src: "/work/loka/home.webp", alt: "Loka home screen with deals, points, categories and restaurants, next to the home screen with order status cards and the one with the floating cart bar", caption: "The full home page, with order status cards and the floating cart bar." },
        { type: "h", text: { en: "Search" } },
        { type: "p", text: { en: "I grouped matching dishes under their restaurants so customers could compare prices alongside delivery times." } },
        { type: "img", width: "wide", ratio: "1362/972", src: "/work/loka/search.webp", alt: "Search screen with popular searches and categories, the keyboard open while typing, and the results list with filter and sort", caption: "Search before typing, while typing, and the results." },
        { type: "h", text: { en: "Restaurant page and dish options" } },
        { type: "p", text: { en: "I separated required choices, such as the cut of chicken, from optional extras. I left sold-out choices visible and marked them Habis so customers could see which items were unavailable." } },
        { type: "img", width: "wide", ratio: "1784/1372", src: "/work/loka/restaurant.webp", alt: "Restaurant page with a promo card and menu list, then the dish screen with required options, optional extras and a note field", caption: "The restaurant page, then the dish screen from the top to the note field." },
        { type: "h", text: { en: "Cart" } },
        { type: "p", text: { en: "I grouped cart items by restaurant and separated cooking notes from delivery instructions so each note goes to the right person." } },
        { type: "img", width: "wide", ratio: "940/1630", src: "/work/loka/cart.webp", alt: "Cart with the delivery address, items grouped by restaurant, payment summary and the continue button, and the two note sheets", caption: "The cart and its two note sheets, one for the order and one for the driver." },
        { type: "h", text: { en: "Orders" } },
        { type: "img", width: "wide", ratio: "940/973", src: "/work/loka/order.webp", alt: "Order list with the History tab selected and the Dalam proses tab selected", caption: "History keeps the reorder action with completed orders. Dalam proses lists active orders." }
      ]
    }
  ],

  /* Archive tag names. The key is what you put in shots[].tag. */
  tagNames: {
    System: { en: "System", id: "Sistem" },
    Product: { en: "Product", id: "Produk" },
    Mobile: "Mobile",
    Brand: "Brand",
    Motion: "Motion",
    Web: "Web",
    Writing: { en: "Writing", id: "Tulisan" }
  },

  /* Archive: a dump of explorations. Each item is one of three kinds:

     1. Image   src: "https://ik.imagekit.io/your_id/checkout.png"
                Opens in the viewer.
     2. Video   video: "https://ik.imagekit.io/your_id/loader.mp4"   (mp4 / webm)
                Plays silently on loop when it scrolls into view, with controls
                in the viewer. Add src as a poster image if you like.
                video can also be a YouTube or Vimeo link: the tile shows the
                thumbnail (automatic for YouTube, set src for Vimeo) and the
                viewer plays the embedded player.
     3. Link    href: "https://dribbble.com/shots/..."   (no video)
                The tile opens the page in a new tab. Use src for its thumbnail.
                A video item can also have href: the viewer then shows
                "Open original".

     Add still: true to a video item to show only its src image on the wall
     (no autoplay); the video still plays in the viewer.

     ratio is optional: leave it out and the wall uses the media's own shape.
     Very tall images (full-page captures) are cropped from the top on the wall
     and scroll in the viewer. The first `featured.archive` items appear on home.
     project links an item to a case study. */
  shots: [
    { title: "TANGKAL", tag: "Brand", ratio: "4/3",
      src: "/archive/tangkal/cover.webp", href: "/archive/tangkal/" },
    { title: { en: "Roha brand language and design system", id: "Bahasa brand dan design system Roha" }, tag: "Brand",
      src: "https://ik.imagekit.io/gorat/gorat/archive/roha-brand-lang.png",
      href: "https://www.rohaworks.com/work/roha-design-system/" },
    { title: { en: "Sorrel Leather, leather goods e-commerce template", id: "Sorrel Leather, template e-commerce barang kulit" }, tag: "Web",
      src: "https://ik.imagekit.io/gorat/project/assets/sorrel-bag/cover-sorrel-leather.png",
      href: "https://www.rohaworks.com/templates/sorrel-leather/" },
    { title: { en: "Pixel Forge, creative agency website concept", id: "Pixel Forge, konsep website agensi kreatif" }, tag: "Web",
      src: "https://ik.imagekit.io/gorat/agency/image-cover.avif", href: "https://www.rohaworks.com/templates/creative-agency/" },
    { title: { en: "Bima Arsana, photographer portfolio website", id: "Bima Arsana, website portofolio fotografer" }, tag: "Web", ratio: "390/844",
      src: "/archive/bima-arsana.png", href: "https://www.rohaworks.com/templates/bima-arsana/" },
    { title: { en: "Teduh Residence, housing cluster marketing site", id: "Teduh Residence, situs pemasaran klaster perumahan" }, tag: "Web",
      src: "https://ik.imagekit.io/gorat/project/assets/residence/cover-teduh-residence-dev.png", href: "https://www.rohaworks.com/templates/teduh-residence/" },
    { title: { en: "Cute Things by Eca, clay charm e-commerce", id: "Cute Things by Eca, e-commerce clay charm" }, tag: "Web",
      src: "https://ik.imagekit.io/gorat/ctba/kc-5.avif", href: "https://www.rohaworks.com/templates/toys-charm/" },
    { title: { en: "Crypto exchanges don't hold your money", id: "Exchange kripto nggak pegang uang kamu" }, tag: "Motion", ratio: "9/16",
      src: "https://ik.imagekit.io/gorat/gorat/archive/erticle-crypto-ina.jpg",
      video: "https://www.instagram.com/reel/DevWXaZsSVo/" },
    { title: { en: "Indonesia's crypto trading ecosystem", id: "Ekosistem perdagangan kripto Indonesia" }, tag: "Writing",
      src: "https://ik.imagekit.io/gorat/gorat/archive/article-crypto-ina-read.png",
      href: "https://medium.com/@paltigcsinaga/ekosistem-perdagangan-kripto-indonesia-556caafcc520" },
    { title: { en: "Currency color ramp", id: "Ramp warna Currency" }, tag: "System", project: "currency", ratio: "4/5", mockup: "ramp", src: null },
    /* TODO: re-enable with real MyASN images
    { title: { en: "MyASN home", id: "Beranda MyASN" }, tag: "Mobile", project: "myasn", ratio: "9/16", mockup: "mobile", src: null },
    */
    { title: { en: "Merchant settlement report", id: "Laporan settlement merchant" }, tag: "Product", project: "currency", ratio: "4/3", mockup: "chart", src: null },
    { title: { en: "Merchant dashboard, full page", id: "Dashboard merchant, halaman penuh" }, tag: "Product", project: "currency", ratio: "1440/4100", mockup: "console", src: null },
    { title: { en: "Button and input specs", id: "Spesifikasi tombol dan input" }, tag: "System", project: "currency", ratio: "1/1", mockup: "system", src: null },
    { title: { en: "KYC onboarding form", id: "Formulir onboarding KYC" }, tag: "Product", ratio: "3/4", mockup: "form", src: null },
    { title: { en: "Roha wordmark", id: "Wordmark Roha" }, tag: "Brand", ratio: "3/2", mockup: "type", src: null },
    { title: { en: "Loka home", id: "Beranda Loka" }, tag: "Mobile", project: "loka", ratio: "10/21", src: "/work/loka/screen-home.webp" },
    /* TODO: re-enable with real MyASN images
    { title: { en: "Leave request flow", id: "Alur pengajuan cuti" }, tag: "Mobile", project: "myasn", ratio: "9/16", mockup: "mobile", src: null },
    */
    { title: { en: "Payment link checkout", id: "Checkout payment link" }, tag: "Product", ratio: "2/3", mockup: "form", src: null },
    { title: { en: "Neutral palette, dark", id: "Palet netral, gelap" }, tag: "System", project: "currency", ratio: "1/1", mockup: "ramp", src: null },
    { title: { en: "Loka delivery tracking", id: "Pelacakan pesanan Loka" }, tag: "Mobile", project: "loka", ratio: "10/21", src: "/work/loka/screen-tracking.webp" },
    { title: { en: "Studio site hero", id: "Hero situs studio" }, tag: "Brand", ratio: "5/4", mockup: "type", src: null },
    /* TODO: re-enable with real MyASN images
    { title: { en: "Document viewer", id: "Penampil dokumen" }, tag: "Mobile", project: "myasn", ratio: "1170/2532", mockup: "mobile", src: null },
    */
    { title: { en: "Loading state motion study", id: "Studi motion loading state" }, tag: "Motion", ratio: "4/3", mockup: "motion", video: null, src: null }
  ],

  socials: [
    /* LinkedIn and X are hidden for now. Add them back by uncommenting.
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X", href: "https://x.com/" }, */
    { label: "Threads", href: "https://www.threads.com/@rohaworks" },
    { label: "Dribbble", href: "https://dribbble.com/palti28" },
    { label: "Figma", href: "https://www.figma.com/@paltigorat" },
    /* action: "cv" opens the "request my CV" popup instead of a link. */
    { label: "Read CV", action: "cv" }
  ],
  whatsapp: "https://wa.me/6281932594187"
};
