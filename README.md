# Apps

The GitHub Pages site in [`site/`](site/) is a central download and install page for apps by Ron Buchanan.

The site is deployed from the `main` branch by [`.github/workflows/pages.yml`](.github/workflows/pages.yml). After GitHub Pages is enabled for this repository with **GitHub Actions** as the build and deployment source, changes to `site/` deploy automatically.

To add an app, copy one `<li>` in `site/index.html` and change its text, links and `data-topic`. Add its icon (192 px PNG) and screenshot (WebP) under `site/images/`. Once the apps cover more than one topic, topic buttons appear by themselves. Leave version numbers off the page: the download links always fetch the latest release. Screenshots should use demo data only.

[`design-options/`](design-options/) holds earlier mockups and is not deployed.
