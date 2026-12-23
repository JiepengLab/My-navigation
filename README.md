# 求是导航

[打开导航](https://nav.jiepeng.tech/) · [ZJUers 原站](https://zjuers.com/) · [Awesome ZJU Tools](https://zjutools.top/)

一页浏览浙大教学、生活和科研入口。非官方项目，经典主题的排版参考 ZJUers，其他主题提供不同的分组和配色。

- 顶栏可切换本科生、研究生、科研人员。各身份的六个常用网址和搜索引擎分别保存在当前浏览器。
- 点击分类右侧的「编辑」，可以改分类名称、增删网址、修改名称与地址、调整顺序，或仅恢复这一分类的默认值。点击保存后生效，按身份独立记录。移除内置网址只改变该分类，仍可以搜索到站点。
- 点击「外观」可在经典、蓝印、银杏、夜航和拼贴间选择。外观和访问方式由三种身份共用。
- 按 / 查找站点，Esc 退出。输入后按回车可使用所选搜索引擎。
- 「校外访问」可选智能跳转、直接访问或始终使用 WebVPN。校园账号仅在学校网站登录。

## 校内外访问

导航只为 CC98、ZJU Git、教室借用、ETA、团在浙大和本科生院六个预设地址提供跳转。选择智能模式后，点击对应入口才会在新标签页尝试一次不带登录凭据的请求。HTTPS 入口使用目标站，HTTP 入口以 CC98 为参考。有响应时尝试直连，未确认时默认前往 WebVPN。离线则停留，可自行取消或手选。站点返回错误、浏览器限制和网络状态都可能影响判断。

WebVPN 目标是固定的浙大链接，最初对照 [ZJUers 的公开跳转入口](https://zjuers.com/) 整理。运行时在导航页本地选择地址。若学校入口调整，可通过 [WebVPN](https://webvpn.zju.edu.cn/) 手工访问，参见[浙大网络服务](https://its.zju.edu.cn/90690/list.htm)。已连接 RVPN 的用户可选直连。

## 本地数据

自定义网址保存在浏览器站点存储中。旧主站的自定义网址在同一浏览器中可继续使用。访问原校外版或 DIY 版时，如该浏览器保存了自定义链接，旧页面会将这些条目交给同一浏览器内的新版页面。网址不会放进跳转参数或传给服务器，原始记录仍保留。旧分类标题和皮肤不自动套用。“编辑常用”中的“自定义链接备份”可以导出迁入的链接和当前身份新加或修改的网址。导入会追加到自定义链接区，不会替换分类、排序或顶部六个位置。清除站点数据会清除相应设置。

## 维护

主页是独立的 index.html，无需打包。分组、身份、跳转映射分别在 groups、roles 和 destinations 中。发布前请检查手机与桌面、三种身份、外观、常用编辑和网络跳转。旧址仓库 [My-Navigation-webvpn](https://github.com/JiepengLab/My-Navigation-webvpn) 与 [Zjuers-navigation-DIY](https://github.com/JiepengLab/Zjuers-navigation-DIY) 继续保留域名，并负责原浏览器中自定义网址的衔接。

[迁移前版本](https://github.com/JiepengLab/My-navigation/tree/codex/pre-unified-nav-b8fd2b1)
