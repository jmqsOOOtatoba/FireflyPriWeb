import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链自助申请接口（本地调试可临时改为 http://localhost:8788/api/friend-apply）
export const FRIENDS_APPLY_API = "https://pub.mstzuomu.space/api/friend-apply";

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "朋友的世界",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "这里是我的朋友们，欢迎访问他们的博客和网站",

	// 是否显示底部自定义内容（friends.mdx 中的内容）
	showCustomContent: true,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	showComment: true,

	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	randomizeSort: false,
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		title: "夏夜流萤",
		imgurl:
			"https://weavatar.com/avatar/d252655d40d6874417a720bad0a6c5f77f8f6a1fd2f882f8f338402dc37e4190?s=640",
		desc: "飞萤之火自无梦的长夜亮起，绽放在终竟的明天。",
		siteurl: "https://blog.cuteleaf.cn",
		tags: ["Blog"],
		weight: 100, // 权重，数字越大排序越靠前
		enabled: true, // 是否启用
	},
	{
		title: "MIFENG BLOG",
		imgurl: "https://blog.imbee.top/images/logo/logo.webp",
		desc: "一个菜鸟的博客",
		siteurl: "https://blog.imbee.top/",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "Olinl Blog",
		imgurl: "https://blog.olinl.com/assets/images/avatar.webp",
		desc: "分享、实践、学习",
		siteurl: "https://blog.olinl.com",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "fqzlr",
		imgurl: "https://q1.qlogo.cn/g?b=qq&nk=20447289&s=640",
		desc: "躬身入局，心为主理，行有尺度，自持本心.",
		siteurl: "https://blog.fqzlr.top/",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "萧小晓",
		imgurl: "https://blog.lxlovo.top/assets/friends/png.png",
		desc: "一个爱写文的菜鸡。",
		siteurl: "https://blog.lxlovo.top",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "临渊羡鱼",
		imgurl: "https://x1anyu.cn/assets/images/avatar.png",
		desc: "久有羡鱼意，不甘空望川. 躬身耕岁月，步步赴清澜",
		siteurl: "https://x1anyu.cn",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "mccsjs",
		siteurl: "https://mccsjs.cn/",
		desc: "点一盏灯，等待一个迷路的夜🍁",
		imgurl: "https://mccsjs.cn/img/ico.jpg",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "EGS-blog",
		imgurl: "https://blog.egs.cc.cd/hero/avatar.png",
		desc: "heron_i的小站",
		siteurl: "https://blog.egs.cc.cd/",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "Lin Blog",
		imgurl:
			"https://linlog.top/api/uploads/2026/09/1788411216332767920-dca59196a965c5e8.jpg",
		desc: "记录技术、互联网与日常观察",
		siteurl: "https://linlog.top",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "星宇安全实验室",
		imgurl:
			"https://bk.zhaozhiqiang.pw/wp-content/uploads/2026/07/1784847314130_148x148.png",
		desc: "星宇安全实验室，专注网络安全技术分享，记录团队实战经历、安全研究与编程成长笔记，致力于分享网安学习干货。",
		siteurl: "https://bk.zhaozhiqiang.pw",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "团子和蛋糕",
		desc: "如果你喜欢那么欢迎来到我的世界！",
		siteurl: "https://blog.tsh520.cn",
		imgurl: "https://blog.tsh520.cn/assets/ziyuan/tx.webp",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "年华",
		desc: "分享生活和技术。",
		siteurl: "https://blog.amamo.top",
		imgurl: "https://q1.qlogo.cn/g?b=qq&nk=1323860289&s=640",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "MmzMing的知识库",
		desc: "哈基米，南北绿豆",
		siteurl: "https://tblog.mmzhiku.xyz",
		imgurl: "https://i.stardots.io/784774835/StarDots-2026052116374135506.jpg",
		tags: ["Blog"],
		weight: 100,
		enabled: true,
	},
	{
		title: "HZH",
		desc: "Welcome to HZH",
		siteurl: "https://clannad.top",
		imgurl: "https://clannad.top/favicon.png",
		tags: ["Blog"],
		weight: 100,
		enabled: true
	},
	{
		title: "平昊阳's Blog",
		desc: "在心里种花，人生才不会荒芜！",
		siteurl: "https://pinghaoyang.com.cn",
		imgurl: "https://pinghaoyang.com.cn/avatar.webp",
		tags: ["Blog"],
		weight: 100,
		enabled: true
	},
	{
		title: "左沐の手册",
		imgurl: "https://tu.mstzuomu.space/file/头像/1786942479049_azumahead.jpg",
		desc: "热爱是拯救无趣人生的唯一途径",
		siteurl: "https://azuma.mstzuomu.space",
		tags: ["Blog"],
		weight: 1,
		enabled: true,
	},
	{
		title: "张萌萌",
		imgurl: "https://blog.nw177.cn/assets/avatar.webp",
		desc: "春风得意马蹄疾 一日看尽长安花",
		siteurl: "https://blog.nw177.cn",
		weight: 1,
		enabled: true,
	},
	{
		title: "神楽闇の小屋",
		imgurl: "https://blog.kagurayami.top/assets/site/avatar.webp",
		desc: "雨记得天空忘记说的话。",
		siteurl: "https://blog.kagurayami.top/zh-cn/",
		weight: 1,
		enabled: true,
	},
	{
		title: "Alexander",
		imgurl: "https://lanerc.me/avatar.png",
		desc: "记录代码、折腾与生活",
		siteurl: "https://lanerc.me",
		tags: ["Blog"],
		weight: 1,
		enabled: true,
	},
	{
		title: "一只喵⁹",
		imgurl: "https://luvgaze.com/favicon.ico",
		desc: "❀ 等风听雨 ︱ 梅花落 ❀",
		siteurl: "https://luvgaze.com",
		weight: 1,
		enabled: true,
	},
	{
		title: "AzKanna的小站",
		imgurl: "https://blog.azkanna.cn/_astro/avatar.Dgx0_rtv_Z2l8vPi.webp",
		desc: "Ciallo～(∠・ω< )⌒★",
		siteurl: "https://blog.azkanna.cn",
		tags: ["Blog"],
		weight: 1,
		enabled: true,
	},
	{
		title: "Muyu の 小窝",
		imgurl: "https://muyuimg.cc.cd/file/blog/1788157305659_maomao.gif",
		desc: "永远相信美好的事情即将发生",
		siteurl: "https://muyudada.dpdns.org",
		tags: ["Blog"],
		weight: 1,
		enabled: true,
	},
	{
		title: "FurinaFans",
		imgurl: "https://furinafans.com/_astro/avatar.CmRtaOLc_Z4qUwo.webp",
		desc: "你记得花，花就开，你记得我，我就在。",
		siteurl: "https://furinafans.com",
		weight: 1,
		enabled: true,
	},
	{
		title: "鉴业の小站",
		imgurl: "https://jianye.pages.dev/avatar.png",
		desc: "愿我们拥有的时候不要毁， 失去的时候不要悔。",
		siteurl: "https://jianye.pages.dev",
		tags: ["Blog","技术"],
		weight: 1,
		enabled: true,
	},
	{
		title: "SansのBlog",
		imgurl:
			"https://www.notion.so/image/attachment%3A21145ccd-065a-4d6f-bad8-6f117b7a05c0%3Asans-dec26-26.jpg?table=block&id=44328d6f-5735-817e-8dcb-f2647b9526fa&cache=v2",
		desc: "写文字，追动画，也会在游戏里消磨一整个下午",
		siteurl: "https://tazume-sans.cn/",
		weight: 1,
		enabled: true,
	},
	/* friend-autogen-insert-above */
];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
