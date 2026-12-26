export default [
    {
        title: { ja: null, en: null },
        description: {
            ja: "サーバーサイド処理・ビルド環境不要。Vanilla JS + jQueryで静的サイトからヘッドレスCMSのフロントエンドまでPWA + SPAを構築できる軽量フレームワーク「Lunanthus（ルナンサス）」公式サイト",
            en: "No server-side processing or complex build setup required. Lunanthus is a lightweight framework for building PWA + SPA sites and headless CMS frontends with Vanilla JS + jQuery."
        },
        ogImage: "/lunanthus/pwa/lunanthus_install_wide.png",
        canonical: "/",
        changefreq: "weekly",
        priority: 1.0,
        jsonLd: {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Lunanthus",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            softwareVersion: "1.10.0",
            license: "https://opensource.org/licenses/MIT",
            url: "https://lunanthus.blossomsarchive.com/",
            author: {
                "@type": "Person",
                name: "Mizui Miduki"
            }
        },
        path: "/",
        file: "/pages/html/home/home.html",
        style: null
    },
    {
        title: { ja: "Docs", en: "Docs" },
        description: {
            ja: "Lunanthus 1.10.0 のディレクトリ構成、ルーティング、i18n、SEO・プリレンダリング、PWA設定のドキュメント",
            en: "Documentation for Lunanthus 1.10.0 covering directory structure, routing, i18n, SEO, prerendering, and PWA."
        },
        ogImage: "/lunanthus/pwa/lunanthus_install_wide.png",
        canonical: "/docs",
        changefreq: "weekly",
        priority: 0.9,
        jsonLd: {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: "Lunanthus Documentation",
            url: "https://lunanthus.blossomsarchive.com/docs"
        },
        path: "/docs",
        file: "/pages/html/docs/docs.html",
        script: "/pages/js/docs/index.js",
        style: null
    },
    {
        title: { ja: "About", en: "About" },
        description: {
            ja: "Lunanthus（ルナンサス）のバージョン・開発者・ライセンスなどのプロジェクト情報",
            en: "Project information, version, developer, and license details for Lunanthus."
        },
        ogImage: "/lunanthus/pwa/lunanthus_install_wide.png",
        canonical: "/about",
        changefreq: "monthly",
        priority: 0.7,
        path: "/about",
        file: "/pages/html/about/about.html",
        script: "/pages/js/about/index.js",
        style: null
    },
    {
        title: { ja: "404 Not Found", en: "404 Not Found" },
        description: {
            ja: "お探しのページは見つかりませんでした。",
            en: "The requested page could not be found."
        },
        noindex: true,
        sitemap: false,
        prerender: false,
        path: "*",
        file: "/pages/html/404/404.html",
        style: null
    }
];
