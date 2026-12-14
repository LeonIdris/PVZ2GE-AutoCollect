# PVZ2GE 自动收集

为《植物大战僵尸 2：Gardendless》制作的 GP-Next 模组。两版都能在关卡中自动收集阳光、金币、钻石、叶绿素、幼苗和票券，无需开启作弊，也不会模拟按键。

## 下载

从 [v1.3.0 发布页](https://github.com/LeonIdris/PVZ2GE-AutoCollect/releases/tag/v1.3.0) 选择一个 ZIP。请勿同时启用两版。

| 版本 | 关卡收集 | 禅境花园 | JS Modding |
| --- | --- | --- | --- |
| [Lite 免 JS 版](https://github.com/LeonIdris/PVZ2GE-AutoCollect/releases/download/v1.3.0/AutoCollect-Lite-1.3.0.zip) | 自动 | 手动按 A | 无需开启 |
| [Full 完整版](https://github.com/LeonIdris/PVZ2GE-AutoCollect/releases/download/v1.3.0/AutoCollect-Full-1.3.0.zip) | 自动 | 自动照料和拾取 | 需要开启 |

完整版会在当前花园的植物提出需求时执行浇水、施肥、除虫或播放音乐，在金币和钻石落地时拾取。不会自动切换花园。

## 安装与切换

1. 完整版需要先按 F9，在「设置 → 实验性功能」中开启 JS Modding。脚本可在 [main.js](full/scripts/main.js) 中查看。
2. 打开「模组 → 导入 ZIP」，选择上表中的安装包，无需解压。GitHub 自动生成的 Source code 压缩包包含两版源码，不能直接导入。
3. 如果已使用另一版，先取消勾选旧版。勾选所需版本，保存选择并按提示应用或重启。

## 兼容性

基于 PVZ2GE 0.16.31 和 GP-Next 1.6.4 制作。两版共用原生自动收集规则，依赖关卡引用原版通用胜负规则。自定义关卡可能不生效。

关卡配置已在早期版本中实测。v1.3.0 两个安装包均已离线检查，完整版花园功能通过模拟测试，尚待游戏内验证。

## 源码

[full](full) 和 [lite](lite) 各自对应一个模组。打包时将所选目录中的文件直接压缩，确保 pack.json 位于 ZIP 根目录。
