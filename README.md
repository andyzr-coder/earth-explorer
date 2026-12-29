# 地球漫游

[打开交互式地球](https://andyzr-coder.github.io/earth-explorer/) · [观看大陆漂移](https://andyzr-coder.github.io/earth-explorer/#intro) · [直接进入现代地球](https://andyzr-coder.github.io/earth-explorer/#globe) · [侧看珠峰](https://andyzr-coder.github.io/earth-explorer/#everest) · [沿黄河顺流而下](https://andyzr-coder.github.io/earth-explorer/#yellow-flow) · [全球产业地图](https://andyzr-coder.github.io/earth-explorer/#industry-map)

一张可以在立体地球、世界全图和山地近景之间切换的中文地图。从高空看山系和河网，拉近看山脊与河谷，还可以沿途查阅各地的作物、语言、文化和产业资料。

[![地球漫游交互地图预览](./preview.png)](https://andyzr-coder.github.io/earth-explorer/)

## 从远古大陆到今天

第一次打开时，用约 24 秒看 5.35 亿年来的海陆变化。点时间轴上的「2.5 亿年前」，看看非洲和南美洲如何连在一起。再点「1.2 亿年前」，看看南大西洋在哪里出现。拖动时间轴可暂停细看，按空格继续，点右上角「跳过片头」或按 Esc 进入地图。想再看一次，打开右上角「漫游指南」，点「重播大陆漂移」。

[![盘古大陆与可拖动的年代轴](./pangaea.png)](https://andyzr-coder.github.io/earth-explorer/#intro)

## 怎样操作

建议使用支持 WebGL 2 的新版 Edge、Chrome、Safari 或 Firefox。首次访问需下载约 61 MB 地形、古海岸线和专题数据，之后可复用浏览器缓存。普通入口初始只显示地球，按需点开需要的功能。拖动旋转地球，滚轮或双指捏合缩放，双击对准一处拉近。按住右键上下拖动可倾斜视角，左右拖动可环视。触屏上用双指同向上下滑动调整倾角。点指北针回到朝北俯视。

## 从哪里开始

| 想看什么 | 试一试 |
| --- | --- |
| 山脉起伏 | 进入[山地近观](https://andyzr-coder.github.io/earth-explorer/#everest)，从侧面看珠峰。打开「剖面」，拖动画面让金色横线横跨山谷，在剖面图上移动指针查看海拔。 |
| 省、州、邦 | 在「地理」打开「经济作物」，搜索云南，再用省州下拉框切换到四川，比较收获面积靠前的作物。打开「语言与文化」或「宗教构成」查看当地已收录的资料。 |
| 河流与水库 | 在[黄河导览](https://andyzr-coder.github.io/earth-explorer/#yellow-flow)点「播放」，沿途点选城镇和水库。也可从[长江](https://andyzr-coder.github.io/earth-explorer/#yangtze-flow)的「支流导览」出发，跟随水流汇入干流。 |
| 企业与产业 | 打开[全球产业地图](https://andyzr-coder.github.io/earth-explorer/#industry-map)，按行业和总部地区筛选。点地图上的数字展开企业，再点名称查看资料和指标来源。 |
| 海运航线 | 从鹿特丹到新加坡，分别走[苏伊士运河](https://andyzr-coder.github.io/earth-explorer/#europe)和[好望角](https://andyzr-coder.github.io/earth-explorer/#cape)，比较两条路线的航程。点航点可暂停并放大当地。 |

## 如何理解地图上的数据

- 片头取自 A. T. Kocsis 与 C. R. Scotese 的 [PaleoMAP PaleoCoastlines v7.3](https://doi.org/10.5281/zenodo.7994000)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，[原研究](https://doi.org/10.1016/j.earscirev.2020.103463)）。81 期海岸线经栅格化后按年代插值，地表颜色、地形纹理与帧间变化仅作演示。海陆变化也受海平面影响。
- 地球默认采用 WGS 84 椭球。五处内置近景的核心区域采用约 30 米间距的高程网格，狭窄山脊和谷底可能被平滑。其他地区可在「图层」开启联网高程和卫星影像，精度因地区而异。
- 部分行政区沿用旧区划，各地资料覆盖程度不同。地方作物采用 2020 年网格估算，全国概览采用 2024 年统计，两者分类也有差异。语言和文化实例不能用于推算人口比例。
- 企业点位和市场指标来自收录样本，比较前请核对时间、地区和统计口径。水流、海浪和船舶运动均为模拟，不能用于实时水情判断或航海导航。

地形和底图包括 [NOAA ETOPO 2022](https://www.ncei.noaa.gov/products/etopo-global-relief-model)、[NASA Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/)、[Natural Earth](https://www.naturalearthdata.com/) 等资料。部分河道与海岸线数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 ODbL 1.0 提供。启用联网影像后使用的 [EOxCloudless](https://cloudless.eox.at/) 由 EOX IT Services GmbH 提供，含经处理的 Copernicus Sentinel 2025 数据，遵守[非商业使用许可](https://cloudless.eox.at/license-non-commercial)。

本仓库提供可部署的静态网页。地图用于地理学习，界线为概化示意。更多数据来源、许可和操作说明见右上角「漫游指南」及各专题资料卡。
