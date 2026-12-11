# dsh-business-links

English | [中文](README.md)

Manage business-system shortcuts in the DeepSeek Harness (DSH) left sidebar. The plugin provides an expandable submenu, embedded pages, link management, and JSON configuration import and export.

## Screenshots

### Left sidebar

The expanded **Business systems** group shows **客户管理 CRM** (Customer CRM), **项目管理** (Project management), and **管理业务系统** (Manage business systems). The hidden **报表中心** (Reports) entry does not appear in the submenu. [Open the sidebar image](docs/images/sidebar.png).

![Expanded Business systems sidebar with two example links and the management entry](docs/images/sidebar.png)

### Business systems manager

The manager shows three example systems, plus **Import config**, **Export config**, **Add business system**, move, visibility, edit, and remove controls. The **报表中心** (Reports) visibility switch is off. [Open the manager image](docs/images/manager.png).

![Business systems manager with ordering, visibility, edit, remove, import, and export controls](docs/images/manager.png)

The screenshots show the Chinese interface with `example.com` URLs and contain no real business systems or account data.

## Compatibility and installation

This release supports **DSH 0.2.3-alpha.2** and requires Node.js `^24.22.3` or `>=26.13.1`. Client interfaces may differ in other DSH versions; the installer rejects incompatible versions.

After publishing this repository publicly on GitHub, replace `OWNER` with your GitHub user or organization and `COMMIT_SHA` with the published commit:

```sh
dsh plugin --profile web add 'github:OWNER/dsh-business-links#COMMIT_SHA'
dsh --profile web --dump-config
```

The second command should show the `dsh-business-links` layer and its `business-links` plugin row. Then start or refresh the Web workspace. Desktop users can install the same GitHub address for their current profile through the plugin manager. Git installation uses the committed `lib/` files and does not need permission to run a build during installation.

If an existing overlay loads an older `business-links` plugin, remove that row before installing this package so the sidebar entry is not registered twice.

## Features and usage

### Sidebar and embedded pages

Select **Business systems** in the left sidebar to expand or collapse its submenu. Only entries with **Show in sidebar** enabled appear there, in the order shown by the manager; **Manage business systems** follows the system entries. Selecting a system embeds its page in DSH's main area. The page header offers **Open in new window** and **Manage business systems** to return to the manager. Each target site manages its own sign-in; the plugin does not store site credentials.

### Manager actions

Open **Manage business systems** from the sidebar. Each row shows the system name, URL, and the actions below. Reordering, visibility changes, and removal are saved immediately; there is no separate **Save** step for them.

| Action | Result |
| --- | --- |
| **Add business system** | Enter a name and absolute URL, then select **Save** to append the entry. New entries are shown in the sidebar by default. **Cancel** discards the input. |
| **Move up** / **Move down** | Move the entry one position per click. Visible systems immediately follow the new order in the sidebar. **Move up** is disabled on the first row and **Move down** on the last. Hidden entries remain in the overall order and return to their saved position when shown again. |
| **Show in sidebar** | Turn it off to remove the entry from the submenu while keeping it in the manager and exported configuration. Turning it back on restores the saved position. Hiding the system currently open in the main area returns to the manager. |
| **Edit** | Change the name or URL and select **Save**. The entry keeps its order and visibility. **Cancel** discards the changes. |
| **Remove** | Immediately remove the entry and its submenu item. If that system is open, the main area returns to the manager. An earlier export can be imported to restore an accidentally removed entry. |
| **Import config** / **Export config** | Merge systems from a JSON file or download the current configuration, as described below. |

For example, with **CRM, Project management, Reports** in that order, selecting **Move up** on **Reports** produces **CRM, Reports, Project management**. Each browser stores at most 30 systems. Names must be 1–40 characters and URLs no more than 2,048 characters. An HTTPS workspace accepts only HTTPS URLs; an HTTP workspace also accepts HTTP URLs. URLs containing a username or password and non-web schemes such as `javascript:` and `data:` are rejected.

## Importing and exporting link configuration

Select **Export config** in the manager to download `dsh-business-systems.json`. The file lists all systems in manager order, including hidden ones; each entry contains `id`, `title`, `url`, and `visible`. Select **Import config** to merge a JSON file. The example omits `id`, which the plugin generates for new entries:

```json
{
  "version": 1,
  "links": [
    { "title": "Customer CRM", "url": "https://example.com/crm", "visible": true },
    { "title": "Reports", "url": "https://example.com/reports", "visible": false }
  ]
}
```

The file must have `version: 1` and a `links` array. Each entry requires `title` (or `label`) and `url`; `id` is optional, and an omitted `visible` defaults to shown. Import matches existing entries by ID, case-insensitive name, or complete URL: a match is updated in its current position, and new entries are appended in file order. Files are limited to 256 KB and 30 entries. A format or URL validation failure leaves the existing configuration unchanged. The manager shows an error if browser storage is unavailable.

Links are stored in this browser's `localStorage` under `dsh:business-links:v1`; they do not sync across devices. Different DSH accounts on the same browser origin see the same local links. If a target site’s CSP or `X-Frame-Options` prevents iframe embedding, use the new-window action.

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
