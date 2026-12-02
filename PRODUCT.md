# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Great Redemption Ministries (GRM) is a church in Hapeville, near Atlanta. Its website serves members and visitors.

For the 2027 Bible study pages, the primary users are **small-group leaders preparing and teaching a lesson**, usually on a laptop or tablet. Members following along are a secondary audience.

## Product Purpose
The main site presents the church: its services, events, blog, watch-live, giving and contact pages.

The `/bible-study/2027` pages publish the church's 2027 "Year of Peace" quarterly Bible study (theme verse Romans 1:7) as readable web pages.
- **The landing page** lists the four quarters.
- **Each quarter page** is the full study guide:
  - a quarter introduction
  - a character deep dive
  - three months, each with four weekly lessons and an optional fifth week
  - a quarter conclusion

Success means a leader can open a week's lesson quickly and teach directly from it.

## Operating Context
- **Access:** the pages are hidden. People reach the landing page only through a direct link the church shares. The pages are noindexed and have no site header, footer or navigation.
- **Lesson fields:** each weekly lesson has fixed fields in this order:
  - Objective
  - Scriptures
  - Background Lens
  - Word Study (optional)
  - Teaching Points
  - Discussion Questions
  - Reflection and Application
  - Going Deeper
  - Memory Verse
  - Prayer Points
- **Quarters, characters and months:**

  | Quarter | Character | Months |
  |---|---|---|
  | Q1 | Paul | Reconciliation, Love, Redemption |
  | Q2 | Peter | Faith, Trust, Prayer |
  | Q3 | David | Rest, Hope, Unity |
  | Q4 | Jesus | Peacemaking, Gratitude, Joy |

## Capabilities and Constraints
- **Stack:** Next.js 15 (App Router), TypeScript and Tailwind, deployed on Netlify.
- **Layout wrapper:** `src/components/ConditionalLayout.tsx` decides which routes get the site header and footer.
- **Content source:** the Markdown in `GRM_2027_PEACE/12_Bible_Study/src/`, which is also the source of the PDFs.
- **Web only:** the PDFs are not offered for download on the site.
- **Scripture text:** quotations are NIV (2011), verified against the NIV text. The NIV copyright notice must appear.

## Brand Commitments
- **Logo:** the GRM logo is shown on the study pages but does not link to the main site.
- **The 2027 PEACE campaign identity:** established by the theme video, the declaration videos and the study PDFs:
  - the PEACE banner (Jesus by the lake at sunrise, with a city on the hill)
  - deep teal and gold
  - Cinzel for titles and Cormorant for scripture
  - twelve monthly theme images (`public/images/blog/2027-*.webp`)

## Evidence on Hand
- **Study content:** `GRM_2027_PEACE/12_Bible_Study/src/*.md` (four quarters, about 75k words).
- **Banner:** `GRM_2027_PEACE/12_Bible_Study/build/assets/banner.jpg`.
- **Logo:** `public/images/branding/logo.png`.
- **Monthly images:** `public/images/blog/2027-*.webp`.
- **Absent:** testimonials, attendance figures and leader names. Do not invent them.

## Product Principles
- **Teachability first:** a leader should reach any week's lesson in a few seconds and read it comfortably for a long session.
- **Scripture is exact:** never alter quoted NIV text, and keep references visible.
- **Quiet and reverent:** nothing should compete with the Word.
- **Private by design:** the study is not linked from the main site, not indexed, and has no site chrome.
