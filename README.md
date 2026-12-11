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

## 使用方法

1. 点击左侧「业务系统」展开菜单，点击「管理业务系统」。
2. 点击「添加业务系统」，填写名称和完整网址，然后保存。名称最多 40 个字符，网址最多 2048 个字符。
3. 在管理页使用「上移」「下移」调整顺序，使用「左侧显示」开关隐藏或重新显示子菜单；隐藏的链接仍保留在管理页。也可编辑或删除链接。
4. 点击子菜单中的系统名称，在 DSH 主区域打开网页。页面顶部的「在新窗口打开」可用于不能内嵌的网站。

每个浏览器最多保存 30 个链接。HTTPS 工作台只接受 HTTPS 网址；HTTP 工作台也接受 HTTP 网址。带有用户名或密码的网址以及 `javascript:`、`data:` 等非网页协议会被拒绝。

## 导入与导出链接配置

在「管理业务系统」页点击「导出配置」，浏览器会下载 `dsh-business-systems.json`，包含当前顺序和隐藏状态。点击「导入配置」选择 JSON 文件即可合并配置。文件格式如下；导入时 `id` 可省略，插件会为新链接生成 ID：

```json
{
  "version": 1,
  "links": [
    { "title": "客户管理 CRM", "url": "https://example.com/crm", "visible": true },
    { "title": "报表中心", "url": "https://example.com/reports", "visible": false }
  ]
}
```

导入按 ID、名称（不区分大小写）或完整网址识别已有链接。匹配项更新内容并保留原位置；新链接按文件顺序追加。也接受以 `label` 代替 `title` 的链接。文件不得超过 256 KB、30 条；格式或网址校验失败时，现有配置保持不变。

链接保存在当前浏览器的 `localStorage`（键名 `dsh:business-links:v1`）中，不跨设备同步。同一浏览器来源下的不同 DSH 登录账号会看到相同链接。目标网站自行管理登录；若其 CSP 或 `X-Frame-Options` 禁止 iframe 嵌入，请使用新窗口打开。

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
