export default {
	id: "talkdesk",
	name: "Talkdesk",
	website: "https://www.talkdesk.com",
	category: "Customer support",
	signals: [
		{
			resource:
				/\/\/talkdeskchatsdk\.talkdeskapp\.(?:com|eu)\/v\d+\/talkdeskchatsdk\.js/,
		},
	],
};
