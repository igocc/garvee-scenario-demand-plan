# GARVEE 场景工作台

[打开工作台](https://igocc.github.io/garvee-scenario-demand-plan/workflow/) · [操作手册](handbook.md) · [分工表](tasks.csv)

用制冰机、车棚和快换架练习条件选型。切到「需求与证据」整理问题，进入「编辑与预览」制作独立专题或主款商品页片段。「发布与复测」用于人工核对与比较实际计数。

在浏览器中处理输入。刷新前分别保存各案例 JSON，导入后重新核对。内部字段只写入本地 JSON 和核对单。请勿填写个人或机密信息。示例仅据公开商品页编写，页面不会替你发布到店铺。

本目录是静态站点。用 `python3 -m http.server 8000` 预览。修改 `guide.js` 后运行 `node generate.cjs` 同步生成 Markdown 和带 UTF-8 BOM 的 CSV。
