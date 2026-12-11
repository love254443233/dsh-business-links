# 业务系统侧栏插件

为 DeepSeek Harness（DSH）Web 工作台增加可展开的「业务系统」菜单。用户可在管理页添加、编辑、排序、隐藏、导入或导出业务系统网址；点击子菜单后，网页在 DSH 主区域打开，也可使用「在新窗口打开」。

## 适用版本

此仓库的预构建文件面向 **DSH 0.2.3-alpha.2** 与其要求的 Node.js 版本。插件使用该版本的客户端侧栏接口；其他版本需要重新编译并验证，安装时的兼容性检查会拒绝不匹配的版本。

## 从 GitHub 安装

将本仓库上传到公开 GitHub 仓库后，在安装了匹配版本 DSH 的机器上运行：

```sh
dsh plugin --profile web add 'github:OWNER/dsh-business-links#COMMIT_SHA'
dsh --profile web --dump-config
dsh --profile web
```

把 `OWNER` 和 `COMMIT_SHA` 换成实际仓库所有者与已发布的 commit。`--dump-config` 应显示 `@deepseek-ai/dsh-business-links` 层和 `business-links` 插件行。已经运行的 Web 工作台需要重启或重新加载配置。桌面版用户可在应用内的插件管理页面为当前 profile 安装同一仓库。

也可以在 DSH 的插件管理页面粘贴 `github:OWNER/dsh-business-links#COMMIT_SHA` 安装。此仓库已包含 `lib/`，安装时无需执行构建脚本。若原有 overlay 已手动加载 `business-links`，请先移除其中的旧插件行，避免两个来源同时注册同一个侧栏入口。

## 使用与数据

在左侧展开「业务系统」，进入「管理业务系统」添加网址。每个浏览器最多保存 30 个链接；HTTPS 工作台只接受 HTTPS 网址，HTTP 工作台也可添加 HTTP 网址。目标网站的登录仍由目标网站负责。若网站禁止 iframe 嵌入，请使用新窗口打开。

配置保存在当前浏览器的 `localStorage` 中，不跨设备同步；同源下的不同 DSH 登录账号会看到相同的本地链接。导出为包含 `version: 1` 和 `links` 的 JSON 文件。导入会按 ID、名称（不区分大小写）或完整网址合并，保留原有位置并追加新链接；无效文件不会修改当前配置。请仅导入来自可信来源的配置文件。

## 仓库内容与维护

- `src/`：TypeScript 与 React 源码。
- `lib/index.js`、`lib/client.js`：供 DSH 加载的预构建文件。
- `cordis.patch.yml`：安装后自动启用插件的 Web profile 配置层。

客户端构建使用 DSH 0.2.3-alpha.2 源码树中的专用打包器。修改 `src/` 后，需要在同版本 DSH 源码树中重新构建 `@deepseek-ai/dsh-business-links`，将新的 `lib/` 文件复制到此仓库，并再次验证安装。只改源码而不更新 `lib/` 不会改变用户安装后的行为。

本插件依据 MIT 许可证分发。源代码来自 DeepSeek Harness 的 `packages/experimental/business-links`。

## 上传到自己的 GitHub

在 GitHub 新建一个空的公开仓库 `dsh-business-links`，然后在此目录运行：

```sh
git remote add origin git@github.com:OWNER/dsh-business-links.git
git push -u origin main
```

将 `OWNER` 换成你的 GitHub 用户名或组织名。推送后，把上文的安装命令替换为仓库实际的 commit SHA，即可分享给其他使用相同 DSH 版本的用户。
