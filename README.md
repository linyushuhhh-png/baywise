# Baywise 国内部署包

腾讯云 CloudBase 云托管可选择本地代码上传，使用根目录的 Dockerfile 自动构建。

- 服务端口：8080，开启公网 WEB 访问。
- 运行时环境变量 `ZHIHU_ACCESS_SECRET`：知乎开放平台的 Access Secret。仅在云控制台配置。
- 运行时环境变量 `PUBLIC_ORIGIN`：最终给评审的完整 HTTPS 域名，例如 `https://example.com`。只填协议和域名。从控制台获得访问地址后配置，并重新部署。使用自定义域名时填实际使用的自定义域名。
- 本机运行：Node.js 22+，在项目根目录运行 `npm run build`，再运行 `npm start`。默认端口 8080。

上线验收：用内地网络访问首页和 /demo，载入示例并点「帮我整理」，确认直答卡出现且能够生成行动卡。

## Git 仓库与验收

- 把本目录作为部署构建的根目录，在 CloudBase 选择 GitHub 仓库和目标分支。原 CloudBase 上传 ZIP 也可以作为后备来源。
- `.env.example` 留空的密钥项仅用于列出变量。线上变量在云控制台配置，本机可通过 shell 环境变量传入，或将本机配置放进忽略的 `.env` 并用 `node --env-file=.env server.mjs` 启动。
- 检查首页 `/`、体验入口 `/demo`、两套示例和改期。只有在已有有效密钥且 `POST /api/organize` 真实返回时，才算直答上线验证。
- 本项目含知乎活动 IP 衍生素材。公开仓库或再分发素材前请确认使用权限。
