# 故障排除

## 面板打不开

1. 按 <kbd>F9</kbd>。如果没有任何反应，说明 DefiladeSE 没有运行：先解决这个问题。
2. 在它的模组列表中找 Quartermaster。如果没有，检查文件夹：`mods/quartermaster/mod.json`。
3. 可能有其他模组占用了 <kbd>F8</kbd>。用 Mod Dock 中的按钮打开面板，在 **Host settings**（主程序设置）中换一个按键。

## 某个功能显示 BLOCKED

它的卡片会说明原因。最常见的情况是某个做同样事情的旧模组处于开启状态：在 **Mods**（模组）中关掉它，功能就会自行启动。见[安装](install.md#如果你还用其他模组)。

## 某个按钮不出现

| 按钮 | 所需条件 |
|---|---|
| FORM CONVOY | 选中两辆或更多载具 |
| 车队面板 | 选中一个车队，且设置中 **Convoy panel** 已开启 |
| COVER | 步兵班与车队一起选中 |
| BOARD AS CREW | 选中士兵，且你点击的载具有空的车组座位 |
| CAPTURE AS CREW | 选中士兵，且敌方载具内无人 |
| AT BULLETS | 选中一名狙击手 |
| LAND + EXIT | 选中一架载有士兵的运输直升机 |
| HELI PICKUP | 选中士兵，且你有一架有空位的运输直升机 |

## 没有人回到我的载具上

- 载具仍有损伤。弃车后，车组要等到它能移动和射击才回去。
- 是你在它状况良好时自己让人下车的：使用 **BOARD AS CREW**。
- 附近的车组乘员另有命令，或 40 米内没有车组乘员。

## 载具开进了河里

开启[副驾驶 (Copilot)](driving.md) 时，载具经桥梁过河，被派往河中某处的载具会开到最近的岸边。请确认 Copilot 及其设置 **Every vehicle drives itself** 已开启：否则单独下令的载具走游戏自带的路线，有时会在过不去的地方强行过河。如果两者都已开启，请[报告问题](#报告问题)。

## 重新加载后出现怪现象

在对局中重新加载模组可能会移除某些模组的单位，并解散车队。尽量在主菜单中重新加载，对局中避免使用 DefiladeSE 自带的 **Reload Mods**：改为对单个模组或功能使用 **RELOAD**。

## 报告问题

1. 写下你做了什么、期望发生什么、实际发生了什么，以及当时的时钟时间。
2. 附上游戏日志：`godot.log`，位于 `mods` 旁边的 `logs` 文件夹。游戏每次启动都会新建一份，所以请在再次游玩前先复制出来。
3. 说明开启了哪些其他模组。

把这些写进社区页面上的[错误报告](https://github.com/Neco-Mods/defilade-quartermaster-community/issues/new/choose)：表单会逐项询问。想法和问题请发到它的 [Discussions](https://github.com/Neco-Mods/defilade-quartermaster-community/discussions)。

日志记录了运行的版本、每个功能启动时做了什么，以及所有警告和错误。在日志中查找 `[qm/` 加功能名称，例如 `[qm/crew]`。
