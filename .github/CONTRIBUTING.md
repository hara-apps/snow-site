# Publishing snow.harma.cc

Keep the existing branch-based GitHub Pages build with Jekyll. Publish the entire
candidate in one commit on top of current main. Preserve `seo-check.txt` on
updates **and rollbacks**. A full export must retain this file. Adding
`.nojekyll`, excluding the check or switching to a raw static upload bypasses
it. If changing the publisher, provide an equivalent pre-deployment check first.

## Required files

* Keep the Google verification meta element once in the static head of the
  root index.html. Keep the Yandex verification HTML at its current root path.
* Preserve CNAME, robots.txt and sitemap.xml. Update the routes list in
  seo-check.txt with the sitemap when adding pages. Keep the language pairs.
* Keep the canonical URL, hreflang, crawl directives, title, description,
  social cards and schema data on each page. Text and media may evolve.
  The check matches the current static tag format, including attribute order.
  Review the corresponding check if the markup format changes intentionally.

## Release check

A missing input or an SEO_ERROR_* include failure means Jekyll stopped before
deployment. The missing include is the assertion, so fix the input instead
of adding an empty include. Compare with the last successful deployment.
The first verified content snapshot is commit 65c063ddc8559f6eb8e2bfd8d73b3a808f562bf0.
Restore only the affected metadata or static file, keeping current game assets.

After a successful Pages run, check /seo-check.txt over HTTPS for the new
revision and page count. Verify the Google meta in the delivered HTML, Yandex
response, robots.txt, sitemap.xml and all its URLs without authentication.
A previous release may remain live while a new build is pending or failed.
The marker checks the build only. It does not report crawler or ownership status.
