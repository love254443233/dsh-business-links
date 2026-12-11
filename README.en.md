# dsh-business-links

English | [中文](README.md)

Manage business-system shortcuts in the DeepSeek Harness (DSH) left sidebar. The plugin provides an expandable submenu, embedded pages, link management, and JSON configuration import and export.

![Expanded Business systems sidebar with two example links and the management entry](docs/images/sidebar.png)

![Business systems manager with ordering, visibility, import, and export controls](docs/images/manager.png)

The screenshots use `example.com` URLs and contain no real business systems or account data.

## Compatibility and installation

This release supports **DSH 0.2.3-alpha.2** and requires Node.js `^24.22.3` or `>=26.13.1`. Client interfaces may differ in other DSH versions; the installer rejects incompatible versions.

After publishing this repository publicly on GitHub, replace `OWNER` with your GitHub user or organization and `COMMIT_SHA` with the published commit:

```sh
dsh plugin --profile web add 'github:OWNER/dsh-business-links#COMMIT_SHA'
dsh --profile web --dump-config
```

The second command should show the `dsh-business-links` layer and its `business-links` plugin row. Then start or refresh the Web workspace. Desktop users can install the same GitHub address for their current profile through the plugin manager. Git installation uses the committed `lib/` files and does not need permission to run a build during installation.

If an existing overlay loads an older `business-links` plugin, remove that row before installing this package so the sidebar entry is not registered twice.

## Using the plugin

1. Expand **Business systems** in the left sidebar and select **Manage business systems**.
2. Select **Add business system**, enter a name and absolute URL, and save. Names are limited to 40 characters and URLs to 2,048 characters.
3. Use **Move up** and **Move down** to reorder entries. Turn off **Show in sidebar** to hide a submenu item without deleting it; hidden entries remain in the manager. Entries can also be edited or removed.
4. Select a system in the submenu to open it in DSH's main area. Use **Open in new window** in the page header when a site cannot be embedded.

Each browser stores at most 30 links. An HTTPS workspace accepts only HTTPS URLs; an HTTP workspace also accepts HTTP URLs. URLs containing a username or password and non-web schemes such as `javascript:` and `data:` are rejected.

## Importing and exporting link configuration

Select **Export config** on the manager page to download `dsh-business-systems.json`, including link order and visibility. Select **Import config** to merge a JSON file. The format below omits `id`, which the plugin generates for new entries:

```json
{
  "version": 1,
  "links": [
    { "title": "Customer CRM", "url": "https://example.com/crm", "visible": true },
    { "title": "Reports", "url": "https://example.com/reports", "visible": false }
  ]
}
```

Import matches existing entries by ID, case-insensitive name, or complete URL. A match is updated in its current position; new entries are appended in file order. `label` is also accepted in place of `title`. Files are limited to 256 KB and 30 entries. A format or URL validation failure leaves the existing configuration unchanged.

Links are stored in this browser's `localStorage` under `dsh:business-links:v1`; they do not sync across devices. Different DSH accounts on the same browser origin see the same local links. Each target site manages its own sign-in. If its CSP or `X-Frame-Options` prevents iframe embedding, use the new-window action.

## Plugin configuration and maintenance

[`cordis.patch.yml`](cordis.patch.yml) automatically inserts the `business-links` plugin row when installed. No API key or business URL belongs in the plugin configuration; add URLs in the manager or import the JSON file above. This plugin provides human navigation only and adds no model tools or inputs.

`src/` contains the TypeScript and React source; `lib/` contains prebuilt files loaded by DSH. The Client build uses the dedicated bundler in the DSH 0.2.3-alpha.2 source tree. After changing source, rebuild with that DSH version and commit the new `lib/`; changing `src/` alone does not change installed behavior.

The plugin is distributed under the MIT license. Its source was extracted from `packages/experimental/business-links` in DeepSeek Harness.

## Publishing to GitHub

Create an empty public GitHub repository named `dsh-business-links`, then run from this directory:

```sh
git remote add origin git@github.com:OWNER/dsh-business-links.git
git push -u origin main
```

Replace `OWNER` with the actual user or organization. Share a commit-pinned install command so later repository updates do not silently change the installed code.
