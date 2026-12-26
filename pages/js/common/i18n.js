import { getLocale, registerMessages, setFallbackLocale, setLocale } from "/lunanthus/spa/i18n.js";

setFallbackLocale("ja");

const MESSAGES = {
    ja: {
        nav: {
            home: "Home",
            docs: "Docs",
            about: "About"
        },
        footer: {
            copy: "© 2026 Lunanthus — Developed by Mizui Miduki (MIT License)"
        },
        home: {
            heroTitle: "Vanilla JS でつくる、軽やかな PWA + SPA",
            heroSubtitle: "Lunanthus（ルナンサス）は、外部ライブラリやサーバーサイド処理・複雑なビルド環境なしで、静的サイトからヘッドレス CMS のフロントエンドまで PWA + SPA で構築できる軽量フレームワークです。",
            ctaDocs: "ドキュメントを見る",
            ctaGithub: "GitHub で見る",
            featuresTitle: "Lunanthus の特徴",
            featuresDesc: "HTML・CSS・JavaScript のシンプルな構成のまま、モダンな体験を提供します。",
            f1Title: "シンプルな SPA ルーティング",
            f1Desc: "routes.js にパスとテンプレートを定義するだけ。History API と並列 fetch により、高速でスムーズに画面が切り替わります。",
            f2Title: "PWA 標準サポート",
            f2Desc: "manifest.json と Service Worker（sw.js）を標準で組み込み済み。インストール可能な Web アプリをすぐに公開できます。",
            f3Title: "多言語対応（i18n）",
            f3Desc: "1.6.0 から組み込みの i18n モジュールを搭載。data-i18n 属性と辞書登録だけで日英などの言語切り替えに対応できます。",
            f4Title: "SEO・プリレンダリング & サイトマップ",
            f4Desc: "OGP・canonical・JSON-LD の動的出力に加え、静的 HTML プリレンダリングと sitemap.xml 自動生成スクリプトを標準搭載。",
            f5Title: "サーバーサイド処理不要",
            f5Desc: "Node.js サーバーや PHP などのバックエンド実行環境は不要。GitHub Pages・Cloudflare Pages・共用レンタルサーバーなど静的ホスティングに置くだけで動作します。",
            f6Title: "ゼロ依存 & ビルド不要",
            f6Desc: "jQuery などの外部ライブラリもバンドラーも不要。素の HTML・CSS・Vanilla JS をそのまま書いてすぐに公開できます。",
            cmsBadge: "Headless CMS Ready",
            cmsTitle: "ヘッドレス CMS のフロントエンドにも最適",
            cmsDesc: "動的ルート（:slug）と getParams() を使えば、WordPress REST API・microCMS・Contentful などのヘッドレス CMS から取得した記事やページを高速な SPA として配信できます。",
            cmsCta: "連携方法を見る"
        },
        docs: {
            title: "ドキュメント",
            subtitle: "Lunanthus 1.11.0 のディレクトリ構成やルーティング、i18n・SEO・プリレンダリング・CLI ツールの使い方を解説します。",
            tocTitle: "目次",
            tocStructure: "ディレクトリ構成",
            tocRoutes: "ルーティング定義",
            tocNavigate: "SPA ヘルパー API",
            tocUx: "HTML インクルード・遷移機能",
            tocCms: "ヘッドレス CMS 連携",
            tocI18n: "多言語対応 (i18n)",
            tocSeo: "SEO・プリレンダリング・フィード",
            tocCli: "開発・運用 CLI ツール",
            tocPwa: "PWA 設定",
            tocServer: "サーバー設定 (.htaccess)",
            copy: "コピー",
            copied: "コピーしました"
        },
        about: {
            title: "About Lunanthus",
            subtitle: "Lunanthus（ルナンサス）のプロジェクト情報と開発者情報です。",
            projectInfo: "プロジェクト情報",
            projectDesc: "外部ライブラリ・サーバーサイド処理・ビルドツール不要で PWA + SPA 対応の Web サイトを構築できる軽量フレームワークです。",
            labelName: "名称",
            labelVersion: "バージョン",
            labelDeveloper: "開発者",
            labelLicense: "ライセンス",
            resources: "リソース・リンク",
            resourcesDesc: "ソースコードの閲覧や Issue の報告、使い方ドキュメントはこちらからアクセスできます。",
            labelGithub: "GitHub (本体)",
            labelDocs: "ドキュメント",
            labelHome: "ホーム",
            linkDocs: "Docs ページへ",
            linkHome: "Home ページへ"
        },
        notFound: {
            title: "ページが見つかりません",
            desc: "お探しのページは移動または削除された可能性があります。",
            backHome: "ホームへ戻る"
        }
    },
    en: {
        nav: {
            home: "Home",
            docs: "Docs",
            about: "About"
        },
        footer: {
            copy: "© 2026 Lunanthus — Developed by Mizui Miduki (MIT License)"
        },
        home: {
            heroTitle: "Lightweight PWA + SPA built with Vanilla JS",
            heroSubtitle: "With zero external dependencies, no server-side processing, and no complex build pipelines, Lunanthus lets you build PWA + SPA websites—from static sites to headless CMS frontends.",
            ctaDocs: "Read the Docs",
            ctaGithub: "View on GitHub",
            featuresTitle: "Why Lunanthus",
            featuresDesc: "Deliver a modern web experience while keeping a clean HTML, CSS, and JavaScript structure.",
            f1Title: "Simple SPA Routing",
            f1Desc: "Just define paths and templates in routes.js. History API and parallel fetching provide fast, seamless transitions.",
            f2Title: "Built-in PWA Support",
            f2Desc: "Includes manifest.json and Service Worker (sw.js) out of the box so your site is installable right away.",
            f3Title: "Built-in i18n",
            f3Desc: "Added in 1.6.0: register translation dictionaries and use data-i18n attributes for instant multi-language switching.",
            f4Title: "SEO, Prerendering & Sitemap",
            f4Desc: "Supports OGP, canonical, and JSON-LD metadata plus static HTML prerendering and automatic sitemap.xml generation.",
            f5Title: "No Server-Side Processing",
            f5Desc: "No Node.js runtime or PHP backend required. Deploy directly to static hosting like GitHub Pages, Cloudflare Pages, or shared hosting.",
            f6Title: "Zero Dependencies & Zero Build",
            f6Desc: "No jQuery or bundler required. Write plain HTML, CSS, and Vanilla JS and publish right away.",
            cmsBadge: "Headless CMS Ready",
            cmsTitle: "Great for Headless CMS Frontends",
            cmsDesc: "Combine dynamic routes (:slug) with getParams() to fetch posts from WordPress REST API, microCMS, or Contentful and render them as a fast SPA.",
            cmsCta: "See Integration Guide"
        },
        docs: {
            title: "Documentation",
            subtitle: "Learn how to use Lunanthus 1.11.0: project structure, routing, i18n, SEO, prerendering, and CLI tools.",
            tocTitle: "Contents",
            tocStructure: "Directory Structure",
            tocRoutes: "Routing (routes.js)",
            tocNavigate: "SPA Helper API",
            tocUx: "HTML Includes & Transitions",
            tocCms: "Headless CMS Integration",
            tocI18n: "Internationalization (i18n)",
            tocSeo: "SEO, Prerender & Feeds",
            tocCli: "CLI & Dev Tools",
            tocPwa: "PWA Configuration",
            tocServer: "Server Config (.htaccess)",
            copy: "Copy",
            copied: "Copied!"
        },
        about: {
            title: "About Lunanthus",
            subtitle: "Project and developer information for Lunanthus.",
            projectInfo: "Project Info",
            projectDesc: "A lightweight framework for building PWA + SPA websites with zero dependencies, no server-side processing, and no build tools.",
            labelName: "Name",
            labelVersion: "Version",
            labelDeveloper: "Developer",
            labelLicense: "License",
            resources: "Resources",
            resourcesDesc: "Browse the source code, report issues, or read the documentation.",
            labelGithub: "GitHub",
            labelDocs: "Documentation",
            labelHome: "Home",
            linkDocs: "Go to Docs",
            linkHome: "Go to Home"
        },
        notFound: {
            title: "Page Not Found",
            desc: "The page you are looking for might have been moved or removed.",
            backHome: "Back to Home"
        }
    }
};

let messagesRegistered = false;

const ensureMessagesRegistered = () => {
    if (messagesRegistered) {
        return;
    }
    messagesRegistered = true;
    registerMessages(MESSAGES);
};

const updateLangButtons = () => {
    const active = getLocale();
    document.querySelectorAll(".lang-btn").forEach((btn) => {
        const lang = btn.getAttribute("data-lang");
        btn.classList.toggle("is-active", lang === active || active.startsWith(`${lang}-`));
    });
};

document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang) {
            ensureMessagesRegistered();
            setLocale(lang);
            updateLangButtons();
        }
    });
});

window.addEventListener("lunanthus:locale-changed", updateLangButtons);
updateLangButtons();

// 初期表示がすでに日本語で描画されている場合はアイドル時まで辞書適用を遅延し、LCP への影響をなくす
const initialLocale = getLocale();
if (initialLocale !== "ja" && !initialLocale.startsWith("ja-")) {
    ensureMessagesRegistered();
} else if ("requestIdleCallback" in window) {
    window.requestIdleCallback(() => ensureMessagesRegistered());
} else {
    setTimeout(ensureMessagesRegistered, 200);
}

export {};
