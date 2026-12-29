# 地球漫游

[打开交互式地球](https://andyzr-coder.github.io/earth-explorer/) · [侧看珠峰](https://andyzr-coder.github.io/earth-explorer/#everest) · [沿黄河顺流而下](https://andyzr-coder.github.io/earth-explorer/#yellow-flow) · [全球产业地图](https://andyzr-coder.github.io/earth-explorer/#industry-map)

一张可以在立体地球、世界全图和山地近景之间切换的中文地图。从高空看山系和河网，拉近看山脊与河谷，还可以沿途查阅各地的作物、语言、文化和产业资料。

[![地球漫游交互地图预览](./preview.png)](https://andyzr-coder.github.io/earth-explorer/)

## 怎样操作

用支持 WebGL 2 的浏览器打开。拖动旋转地球，滚轮或双指捏合缩放，双击对准一处拉近。按住右键上下拖动可倾斜视角，左右拖动可环视。触屏上用双指同向上下滑动调整倾角。点指北针回到朝北俯视。

## 从哪里开始

| 想看什么 | 试一试 |
| --- | --- |
| 山脉起伏 | 进入[山地近观](https://andyzr-coder.github.io/earth-explorer/#everest)，从侧面看珠峰。打开「剖面」，拖动画面让金色横线横跨山谷，在剖面图上移动指针查看海拔。 |
| 省、州、邦 | 在「地理」打开「经济作物」，搜索云南，再用省州下拉框切换到四川，比较收获面积靠前的作物。打开「语言与文化」或「宗教构成」查看当地已收录的资料。 |
| 河流与水库 | 在[黄河导览](https://andyzr-coder.github.io/earth-explorer/#yellow-flow)点「播放」，沿途点选城镇和水库。也可从[长江](https://andyzr-coder.github.io/earth-explorer/#yangtze-flow)的「支流导览」出发，跟随水流汇入干流。 |
| 企业与产业 | 打开[全球产业地图](https://andyzr-coder.github.io/earth-explorer/#industry-map)，按行业和总部地区筛选。点地图上的数字展开企业，再点名称查看资料和指标来源。 |
| 海运航线 | 从鹿特丹到新加坡，分别走[苏伊士运河](https://andyzr-coder.github.io/earth-explorer/#europe)和[好望角](https://andyzr-coder.github.io/earth-explorer/#cape)，比较两条路线的航程。点航点可暂停并放大当地。 |

## 如何理解地图上的数据

- 地球默认采用 WGS 84 椭球。五处内置近景的核心区域采用约 30 米间距的高程网格，狭窄山脊和谷底可能被平滑。其他地区可在「图层」开启联网高程和卫星影像，精度因地区而异。
- 部分行政区沿用旧区划，各地资料覆盖程度不同。地方作物采用 2020 年网格估算，全国概览采用 2024 年统计，两者分类也有差异。语言和文化实例不能用于推算人口比例。
- 企业点位和市场指标来自收录样本，比较前请核对时间、地区和统计口径。水流、海浪和船舶运动均为模拟，不能用于实时水情判断或航海导航。

更多数据来源、许可和操作说明见地图右上角的「漫游指南」及各专题资料卡。
