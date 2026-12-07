/**
 * 友链数据。
 *
 * 加一个人就往下复制一段：
 *
 *   {
 *     name: "队友的昵称",
 *     url: "https://队友的博客地址",
 *     avatar: "https://头像地址",   // 可选，不填就只显示昵称
 *     description: "一句话介绍",     // 可选
 *   },
 *
 * 注意：url 必须以 https:// 或 http:// 开头，不要写成 /xxx。
 */
export type FriendLink = {
	name: string;
	url: string;
	avatar?: string;
	description?: string;
};

export const friends: FriendLink[] = [
	{
		name: "Shalowtar",
		url: "https://shaloworld.pages.dev/",
		avatar: "/friends/shalowtar.jpg",
		description: "逆向手",
	},
	{
		name: "TheGolden",
		url: "https://the-g0lden.top",
		avatar: "/friends/thegolden.jpg",
		description: "web 手",
	},
	{
		name: "UtMoon",
		url: "https://moonlit-ctf.deed.page/",
		avatar: "/friends/utmoon.jpg",
		description: "pwn 手",
	},
];
