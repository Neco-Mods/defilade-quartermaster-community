# 安装

Quartermaster 运行在 DefiladeSE 上，DefiladeSE 是 Defilade 的模组加载器。

## 你需要

- Defilade
- DefiladeSE 1.1.3 或更高版本，已安装且能正常工作：在游戏中按 <kbd>F9</kbd> 会打开它的菜单

## 安装步骤

1. 找到 DefiladeSE 存放模组的文件夹：

| 系统 | 文件夹 |
|---|---|
| macOS | `~/Library/Application Support/Godot/app_userdata/Defilade/mods` |
| Windows | `%APPDATA%\Godot\app_userdata\Defilade\mods`，或游戏文件夹里的 `mods` |

2. 把整个 `quartermaster` 文件夹放进去。`mod.json` 最终必须位于 `mods/quartermaster/mod.json`，不能再深一层。
3. 启动游戏。
4. 按 <kbd>F8</kbd>，或点击 DefiladeSE Mod Dock（模组停靠栏）里的 **QUARTERMASTER** 按钮。面板随即打开。

![Mod Dock 中的 QUARTERMASTER 按钮](../img/mod-dock.png)

## 如果你还用其他模组

有些功能与某个旧模组的作用相同。只要那个模组处于开启状态，该功能就显示 **BLOCKED**（被阻止）并保持关闭，避免同一件事做两遍。

| 功能 | 被谁阻止 |
|---|---|
| 车组、反坦克弹 | Crew Fix |
| 车队 | Vehicle Convoy（独立模组） |
| 陡角射击防护 | Steep Shot Guard（独立模组） |
| 爆破桥梁 | Blow Bridges（独立模组） |
| 拍照模式 | Photo Mode（独立模组） |

要换过来，打开 <kbd>F8</kbd>，进入 **Mods**（模组），关闭旧模组。该功能会立即启动，并接管它与旧模组共有的设置。

> **Call to Defilade** 也用它自己的方式管理载具车组。Quartermaster 目前还不会自动察觉这一点：两者同时开启时，它们会向同一批人下达命令。如果你想保留 Call to Defilade 的车组，请关闭[车组](crew.md)功能。

## 更新

1. 关闭游戏。
2. 用新的 `quartermaster` 文件夹替换原来的。

你的设置会保留：它们存放在该文件夹之外。

## 卸载

删除 `quartermaster` 文件夹。如果还要删除设置，请删除 `app_userdata/Defilade` 中与 `mods` 并列的 `quartermaster` 文件夹。
