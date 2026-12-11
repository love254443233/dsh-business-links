# dsh-business-links

[English](README.en.md) | 中文

在 DeepSeek Harness（DSH）的左侧导航栏集中管理业务系统入口。插件提供可展开的子菜单、内嵌网页、链接管理，以及 JSON 配置导入和导出。

![展开后的业务系统侧栏，显示两个示例链接和管理入口](docs/images/sidebar.png)

![业务系统管理页，显示链接排序、显示开关和导入导出操作](docs/images/manager.png)

截图使用 `example.com` 示例网址，不包含实际业务系统或账号数据。

## 兼容性与安装

此版本适用于 **DSH 0.2.3-alpha.2**，需要 Node.js `^24.22.3` 或 `>=26.13.1`。其他 DSH 版本的客户端接口可能不同；安装器会拒绝不匹配的版本。

仓库公开上传到 GitHub 后，将 `OWNER` 替换为 GitHub 用户名或组织名，`COMMIT_SHA` 替换为实际提交号：

```sh
dsh plugin --profile web add 'github:OWNER/dsh-business-links#COMMIT_SHA'
dsh --profile web --dump-config
```

第二条命令应显示 `dsh-business-links` 配置层及 `business-links` 插件行。随后启动或刷新 Web 工作台。桌面应用可在其插件管理页面为当前 profile 安装同一 GitHub 地址。Git 安装直接使用仓库中的 `lib/`，不需要授权安装时构建。

如果已有 overlay 手动加载旧版 `business-links`，先移除旧插件行，再安装本插件，以免重复注册侧栏入口。

## 功能与使用方法

### 侧栏与网页

点击左侧「业务系统」展开或收起子菜单。子菜单只显示已开启「左侧显示」的系统，顺序与管理页中的顺序一致；「管理业务系统」入口始终位于这些系统之后。点击系统名称会在 DSH 主区域内嵌其网页；内嵌页顶部可点击「在新窗口打开」，或点击「管理业务系统」返回管理页。目标网站自行管理登录，插件不会保存网站账号。

### 管理页操作

从侧栏点击「管理业务系统」进入管理页。每个系统占一行，显示名称、网址及以下操作；排序、显示状态和删除操作立即保存，不需要再点击「保存」。

| 操作 | 效果 |
| --- | --- |
| 「添加业务系统」 | 输入名称和完整网址，点击「保存」后追加到列表末尾，并默认在侧栏显示；「取消」放弃本次输入。 |
| 「上移」/「下移」 | 每点击一次移动一位，侧栏中的可见系统随即按新顺序排列。第一项的「上移」和最后一项的「下移」不可用。隐藏的系统仍参与整体排序，重新显示时回到其保存的位置。 |
| 「左侧显示」 | 关闭后立即从侧栏隐藏，但仍保留在管理页和导出的配置中；重新开启后按保存的顺序显示。若正在查看被隐藏的系统，主区域返回管理页。 |
| 「编辑」 | 修改该系统的名称或网址，点击「保存」生效；原有顺序和显示状态保持不变。「取消」放弃修改。 |
| 「删除」 | 立即移除该系统及其侧栏入口；如果正在查看该系统，主区域返回管理页。误删后可从之前导出的配置重新导入。 |
| 「导入配置」/「导出配置」 | 合并 JSON 文件中的系统，或下载当前系统配置；具体格式见下节。 |

例如列表为「CRM、项目管理、报表中心」时，点击「报表中心」的「上移」，顺序变为「CRM、报表中心、项目管理」。每个浏览器最多保存 30 个系统。名称须为 1–40 个字符，网址最多 2048 个字符；HTTPS 工作台只接受 HTTPS 网址，HTTP 工作台也接受 HTTP 网址。带有用户名或密码的网址以及 `javascript:`、`data:` 等非网页协议会被拒绝。

## 导入与导出链接配置

在管理页点击「导出配置」，浏览器会下载 `dsh-business-systems.json`。文件按管理页顺序包含所有系统（包括隐藏项），每项都有 `id`、`title`、`url` 和 `visible`。点击「导入配置」选择 JSON 文件即可合并；导入时 `id` 可省略，插件会为新系统生成 ID：

```json
{
  "version": 1,
  "links": [
    { "title": "客户管理 CRM", "url": "https://example.com/crm", "visible": true },
    { "title": "报表中心", "url": "https://example.com/reports", "visible": false }
  ]
}
```

导入文件的 `version` 必须为 `1`，`links` 必须为数组；每项的 `title`（或 `label`）和 `url` 必填，`id` 可省略，`visible` 省略时默认显示。导入按 ID、名称（不区分大小写）或完整网址识别已有链接：匹配项更新内容并保留原位置，新链接按文件顺序追加。文件不得超过 256 KB、30 条；格式或网址校验失败时，现有配置保持不变。浏览器存储不可用时，管理页会显示保存失败提示。

链接保存在当前浏览器的 `localStorage`（键名 `dsh:business-links:v1`）中，不跨设备同步。同一浏览器来源下的不同 DSH 登录账号会看到相同链接。若目标网站的 CSP 或 `X-Frame-Options` 禁止 iframe 嵌入，请使用新窗口打开。

## 插件配置与维护

仓库的 [`cordis.patch.yml`](cordis.patch.yml) 在安装后自动插入 `business-links` 插件行；无需配置 API Key 或业务系统网址。业务网址通过管理页添加，或通过上述 JSON 文件导入。此插件只提供人工导航，不向模型添加工具或输入。

`src/` 是 TypeScript 和 React 源码，`lib/` 是 DSH 加载的预构建文件。客户端构建使用 DSH 0.2.3-alpha.2 源码树中的专用打包器。修改源码后，须用同版本 DSH 重新构建并提交新的 `lib/`；只修改 `src/` 不会改变安装后的行为。

本插件按 MIT 许可证分发，源代码提取自 DeepSeek Harness 的 `packages/experimental/business-links`。

## 上传到 GitHub

在 GitHub 新建空的公开仓库 `dsh-business-links`，然后在本目录运行：

```sh
git remote add origin git@github.com:OWNER/dsh-business-links.git
git push -u origin main
```

将 `OWNER` 换成实际用户名或组织名。分享安装命令时，建议使用确定的提交号，避免仓库更新后安装到不同代码。
