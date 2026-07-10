# Gomi Guide 実装計画書

作成日: 2026-07-10

---

## 概要

在日外国人向け多言語ゴミ分別ガイド「Gomi Guide」の実装計画。  
**技術スタック**: Next.js 16 (App Router, SSG) + next-intl 4 + Tailwind CSS + Fuse.js  
**対応言語**: 日本語 / English / 中文 / 한국어  
**デプロイ先**: Vercel (Hobby プラン・無料)

---

## フェーズ進捗

| フェーズ | 内容 | 状態 | 完了日 |
|---------|------|------|--------|
| Phase 0 | 雛形 (Next.js + next-intl + i18n 基盤) | ✅ 完了 | 2026-07-10 |
| Phase 1 | 渋谷区 MVP (12品目・検索・カテゴリフィルター) | ✅ 完了 | 2026-07-10 |
| Phase 2 | SEO (title/OGP/sitemap.xml/robots.txt) | ✅ 完了 | 2026-07-10 |
| Phase 2+ | データ拡充・機能強化 | ✅ 完了 | 2026-07-10 |
| Phase 3 | Vercel デプロイ | ⏳ 保留 | - |

---

## Phase 2+ 実装詳細

### A. データ拡充

#### 渋谷区 (既存) — 品目追加

| 追加品目 | カテゴリ |
|---------|---------|
| 紙パック | 古紙 |
| 蛍光灯・LED電球 | 燃えないごみ |
| 小型家電 | 小型家電回収 |

#### 新規地域データ

| 地域 | region_id | 品目数 | 出典 URL |
|------|-----------|--------|----------|
| 新宿区 | shinjuku | 15 | city.shinjuku.lg.jp |
| 豊島区 | toshima | 15 | city.toshima.lg.jp |
| 江戸川区 | edogawa | 15 | city.edogawa.tokyo.jp |
| 大阪市 | osaka | 15 | city.osaka.lg.jp |

> ⚠️ 収集日は地区によって異なる場合があります。最新情報は各自治体の公式サイトでご確認ください。

---

### B. コードアーキテクチャ改善

| ファイル | 変更内容 |
|---------|---------|
| `lib/regions.ts` (新規) | 全地域データを一元管理。全ページがここからimportするため、新地域追加がここだけで完結する |
| `lib/search.ts` | 検索対象を `name` に加え `category`・`notes` も追加 (重み付き) |
| `app/[locale]/[region]/page.tsx` | lib/regions.ts を使用 |
| `app/[locale]/[region]/[item_id]/page.tsx` | lib/regions.ts を使用 |
| `app/sitemap.ts` | lib/regions.ts を使用（新地域追加で自動的にsitemapに反映） |

---

### C. UX・SEO 強化

| 機能 | ファイル | 効果 |
|------|---------|------|
| 多言語 404 ページ | `app/[locale]/not-found.tsx` | 迷子ユーザーをトップへ誘導 |
| PWA manifest | `app/manifest.ts` | スマホのホーム画面にインストール可能 |
| OGP 画像 | `app/opengraph-image.tsx` | SNS シェア時のサムネイル表示 |

---

## Phase 3 以降のロードマップ

| 優先度 | タスク | 備考 |
|--------|-------|------|
| 🔴 高 | Vercel デプロイ | `vercel login` → `vercel --prod` |
| 🔴 高 | Google Search Console 登録 | sitemap.xml を送信してインデックス促進 |
| 🟡 中 | Google Analytics 設置 | 流入ソース・言語別ユーザー数を把握 |
| 🟡 中 | 追加区データ (品川・港・江東区 etc.) | JSON ファイル追加 + lib/regions.ts に1行追記するだけ |
| 🟢 低 | JSON-LD 構造化データ | Google リッチリザルト対応 |
| 🟢 低 | ダークモード対応 | Tailwind の dark: クラス追加 |

---

## 新地域追加手順 (開発者向け)

新しい自治体を追加するには：

1. `data/{prefecture}_{region}.json` を作成
2. `lib/regions.ts` の `regionDataMap` に1行追記
3. `app/[locale]/page.tsx` のトップページ表示グループに region_id を追加

以上で、品目ページ・検索・sitemap・SEOメタデータがすべて自動生成される。
