export default {
	id: "cleverpush",
	name: "CleverPush",
	website: "https://cleverpush.com",
	category: "Email & push",
	signals: [
		{
			resource:
				/\/\/static(?:-eu)?\.cleverpush\.com\/(?:channel\/loader|sdk)\//,
		},
	],
};
