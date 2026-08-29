## Sketch MeaXure

## Sketch MeaXure 2026 兼容修复版

这个分支主要用于让旧版 Sketch MeaXure 在新版 Sketch 中继续可用。

已在 Sketch 2026.2 上验证，并增加 Sketch 2026.3 导出兼容修复：

- 修复导出 HTML 后右侧 CSS / Code Template 为空的问题。
- 修复 Sketch 2026.3 移除 `CSSAttributes` 后图层导出报错的问题。
- 修复手动标注功能在 Sketch 2026 中失效或报错的问题。
- 修复“标注备注”无法生成备注标注的问题。
- 兼容 Sketch 2026 移除的 `setTextBehaviour` API。
- 兼容新版 Sketch 中 `MSLayerArray` 不可用导致的切图标注错误。
- 修复创建共享样式时出现 `undefined is not an object (evaluating 't[e].depends')` 的问题。

> 原项目来自 [hubzyy/sketch-meaxure](https://gitee.com/hubzyy/sketch-meaxure)。这个仓库只是面向 Sketch 2026 的社区兼容修复版，方便仍在使用 Sketch MeaXure 的设计师继续工作。

## 安装 Sketch 2026 修复版

1. 在 GitHub 下载本仓库。
2. 运行 `npm install` 安装依赖。
3. 运行 `npm run build` 生成 `sketch-meaxure.sketchplugin`。
4. 双击生成的 `sketch-meaxure.sketchplugin` 安装，或复制到 Sketch 插件目录。

如果你只想使用插件，不想自己构建，可以在 Releases 中下载打包好的 `.sketchplugin.zip`（如果维护者已发布）。

---

最新版适配2025版本


> 感谢[@utom](https://github.com/utom)、[@jebbs](https://github.com/qjebbs)
> 插件由原来的[@utom](https://github.com/utom)的`Sketch Measure`升级到[jebbs](https://github.com/qjebbs) `Sketch MeaXure`
> 而我在[jebbs](https://github.com/qjebbs) `Sketch MeaXure`的基础上进行优化升级,感谢🙏两位大佬。
> Sketch MeaXure是使用TypeScript对`Sketch Measure`的重新实现，它使用Sketch JavaScript API。

## 安装

⚠️macOS Ventura13.0请下载sketch 94版本～

- [进入下载页面](https://github.com/vikilii/sketch-meaxure-2026/releases)
- 下载 `sketch-meaxure.sketchplugin.zip`
- 解压缩
- 双击Sketch-Meaxure.sketchplugin

[在线预览](http://hubzyy.gitee.io/sketch-meaxure/)

[项目源文件目录](./Directory.md)

## 改进

用户可以识别的改进：

1. 完全适用于最新版本的Sketch（v7.0）。
2. 最新的`色调`功能支持。
3. 轻松调整标记的大小，而不必担心破坏它们。 （`调整大小限制`功能）。
4. 在激活`动画堆栈`的情况下直接导出。
5. 自定义导出画板的顺序。
6. 更好地显示文本片段。
7. 重新组织功能和面板。
   [@jebbs](https://github.com/qjebbs/sketch-meaxure)GitHub

## 二次改进

1. 预览[Demo](http://hubzyy.gitee.io/sketch-meaxure/)
2. 添加瀑布流展示、方便预览、查找设计稿
3. 导出新增`icons`文件夹，文件夹放置缩略图，便于网络跟快的加载。
4. 切图素材可点击一键下载。
5. 新增可选择`像素(px)2x、3x`倍数选项切换、设计稿建议为一倍图，默认导出即可。
6. 在代码提示中新增width、height代码，对字体信息进行了优化，修复切换倍数时字体倍数不变的bug、圆角边框的优化。
7. 复制CSS代码功能
8. 还原了切图标注🥰

## 注意

如果您在管理由Sketch Measure创建的标记（切换隐藏/锁定，删除和导出）时遇到问题，请运行菜单“插件-Sketch MeaXure-帮助-”。

## 👍推荐相关项目

### files-preview-three

为了更好的管理管理导出的项目设计文件，弥补`meaxure`对项目管理上的缺失。

给大家推荐[files-preview-three](https://gitee.com/hubzyy/files-preview-three) 静态文件管理，使项目预览上体验更佳。

【新增】支持模型文件`gib` `gltf` 的预览，方便对模型文件预览，也方便了模型文件的研发对接，同时内嵌了[three-gltf-viewer](https://github.com/donmccurdy/three-gltf-viewer)方便模型调试。

![imga1](https://gitee.com/hubzyy/files-preview-three/raw/three/assets/01.png)

#### files-preview-three更新日志

- **新增文档模式**
- 支持预览 gif、bmp、webp、tif、svga 格式文件
- 项目封面支持 gif 格式
- 修复了 CentOS 下的运行问题
- 优化图片预览体验
- 新增支持模型gib gltf文件预览
- 内嵌[three-gltf-viewer](https://github.com/donmccurdy/three-gltf-viewer)
- 外部资源改为本地资源
- 简化了md文档目录
- 其他bug修复...
