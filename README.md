# Sangamesh Gulle — portfolio
A personal engineering portfolio with five static pages. Next.js App Router renders typed React components at build time. Tailwind handles layout utilities and app/style.css owns the visual system. Markdown and JSON are the content store. No credentials or database are required for the website to work.

## Local development
Use Node 22 and npm. From the extracted folder run `npm ci`, then `npm run dev`. Open the local URL printed by Next. Run `npm run build` for a production export and `npm run typecheck` to check TypeScript. To inspect the included prebuilt export without installing dependencies, run `python -m http.server 8000 --directory out` and visit http://localhost:8000.

## Vercel deployment
Import this folder as a project's root through a connected Git repository, or run `npx vercel --prod` from this directory while signed into the intended Vercel account. The checked-in vercel.json builds with npm run build and publishes out/ as static assets. If using Git, commit the source and package-lock.json. The generated out/ folder is unnecessary in Git. Choose Node 22.x. Vercel supplies the production hostname for the sitemap when system environment variables are exposed. For a custom domain set SITE_URL to the full HTTPS origin and rebuild. Check the deployed home page, both case studies, notebook, profile, robots.txt and sitemap.xml before sharing.

## Content editing
- Edit content/agentic-ai-lab.md and content/mediqwik.md for case studies. Use one # title, an introductory paragraph and ## headings followed by paragraph text. This small Markdown subset is rendered as escaped React text. Adding arbitrary Markdown syntax requires extending the renderer.
- Edit content/profile.md for education, experience, assessment and career interests. Update links and project metadata in lib/content.ts. Edit content/credentials.json for selected recognitions.
- Replace evidence images in public/media after reviewing the contents. The source asset register and reuse prompt are in Portfolio-Build-Brief.md.
- The diagrams depict selected paths inside each project. The notebook deliberately uses illustrative inputs. The GitHub panel calls the public repositories API on request and preserves a profile link during outages. The LeetCode image is a saved snapshot. Its source profile remains available.
- The contact form opens a draft in the visitor's mail client. It never stores messages. For a future project capture, place a sanitized image under public/media, add a figure to its case study, and describe the specific observed action in its caption.

## Release checks
Click the case-study cards, compare both notebook states and open a credential. Test the site with keyboard navigation and narrow viewports. Confirm the profile URLs and résumé sharing after publication. Update the review date and scope before making new project claims.