import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("support, analytics, auth and content services, from what they load", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://client.crisp.chat/l.js",
					"https://widget.intercom.io/widget/abc123",
					"https://cloud.umami.is/script.js",
					"https://acme.eu.auth0.com/oauth/token",
					"https://cdn.sanity.io/images/abc123/production/photo-1200x800.jpg",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Auth0",
		"Crisp",
		"Intercom",
		"Sanity",
		"Umami",
	]);
});

test("self-hosted Umami and Crisp, from their globals", () => {
	const js = { "umami.track": true, CRISP_WEBSITE_ID: "abc" };
	assert.deepEqual(names(detect(page({ js }), technologies)).sort(), [
		"Crisp",
		"Umami",
	]);
});

test("support chats, from their widgets", () => {
	finds([
		{ name: "Tawk.to", page: { js: { Tawk_API: true } } },
		{
			name: "Tawk.to",
			page: {
				resources: ["https://embed.tawk.to/521727297ca1334016000005/18nms7gql"],
			},
		},
		{ name: "LiveChat", page: { js: { LiveChatWidget: true } } },
		{
			name: "LiveChat",
			page: { resources: ["https://cdn.livechatinc.com/tracking.js"] },
		},
		{ name: "Tidio", page: { js: { tidioChatApi: true } } },
		{ name: "Tidio", page: { resources: ["https://code.tidio.co/abc123.js"] } },
		{ name: "Olark", page: { js: { "olark.configure": true } } },
		{
			name: "Olark",
			page: { resources: ["https://static.olark.com/jsclient/loader.js"] },
		},
		{ name: "Gorgias", page: { js: { GorgiasChat: true } } },
		{
			name: "Gorgias",
			page: {
				resources: [
					"https://config.gorgias.chat/bundle-loader/01J5V1J9ZV18ZCZZZ6ZCFDGFE5",
				],
			},
		},
		{ name: "Zoho SalesIQ", page: { js: { "$zoho.salesiq": true } } },
		{
			name: "Zoho SalesIQ",
			page: { resources: ["https://salesiq.zohopublic.com/widget?wc=siq71b2"] },
		},
		{ name: "Chatwoot", page: { js: { chatwootSDK: true } } },
		{
			name: "Chatwoot",
			page: { resources: ["https://app.chatwoot.com/packs/js/sdk.js"] },
		},
		{ name: "Smartsupp", page: { js: { "_smartsupp.key": "b52835d3" } } },
		{
			name: "Smartsupp",
			page: { resources: ["https://www.smartsuppchat.com/loader.js?"] },
		},
		{ name: "JivoChat", page: { js: { jivo_api: true } } },
		{
			name: "JivoChat",
			page: { resources: ["https://code.jivosite.com/widget/abc"] },
		},
		{ name: "Featurebase", page: { js: { Featurebase: true } } },
		{
			name: "Featurebase",
			page: { resources: ["https://do.featurebase.app/js/sdk.js"] },
		},
		{ name: "HubSpot Chat", page: { js: { HubSpotConversations: true } } },
		{
			name: "HubSpot Chat",
			page: {
				resources: ["https://js.usemessages.com/conversations-embed.js"],
			},
		},
	]);
});

test("Drift, from its chat widget", () => {
	finds([
		{
			name: "Drift",
			page: {
				resources: [
					"https://js.driftt.com/include/1796121900000/99n26rrufgk6.js",
				],
			},
		},
		{ name: "Drift", page: { js: { "drift.embedId": "99n26rrufgk6" } } },
	]);
	// a global named drift that no Drift widget set
	const found = names(detect(page({ js: { drift: true } }), technologies));
	assert.ok(!found.includes("Drift"));
});

test("2 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Ada",
			page: { resources: ["https://static.ada.support/embed2.js"] },
		},
		{
			name: "Freshchat",
			page: { resources: ["https://wchat.freshchat.com/js/widget.js"] },
		},
	]);
});

test("Kapa.ai and Chatbase, from the widgets they load", () => {
	finds([
		{
			name: "Kapa.ai",
			page: { resources: ["https://widget.kapa.ai/kapa-widget.bundle.js"] },
		},
		{ name: "Kapa.ai", page: { js: { "Kapa.setSourceGroupIDs": true } } },
		{
			name: "Chatbase",
			page: { resources: ["https://www.chatbase.co/embed.min.js"] },
		},
	]);
});

test("a policy that allows Kapa.ai, or Chatbase's own pages, is neither", () => {
	const found = names(
		detect(
			page({
				headers: {
					"content-security-policy": "script-src https://widget.kapa.ai",
				},
				resources: ["https://www.chatbase.co/pricing"],
			}),
			technologies,
		),
	);
	assert.deepEqual(found, []);
});

test("Sierra, Decagon and Inkeep, from the agents they load", () => {
	finds([
		{
			name: "Sierra",
			page: { resources: ["https://sierra.chat/agent/XnpkUBYBlETL/embed"] },
		},
		{ name: "Sierra", page: { js: { __SIERRA_WEB_SDK_EMBED_HOST__: true } } },
		{
			name: "Decagon",
			page: { resources: ["https://decagon.ai/loaders/oura.js"] },
		},
		{
			name: "Inkeep",
			page: {
				resources: [
					"https://unpkg.com/@inkeep/widget-js@0.5.0-rc.1/dist/embed.js",
				],
			},
		},
		{ name: "Inkeep", page: { js: { "Inkeep.ChatButton": true } } },
	]);
});

test("a policy that allows Sierra or Decagon, or Decagon's own pages, is neither", () => {
	const found = names(
		detect(
			page({
				headers: {
					"content-security-policy":
						"script-src https://sierra.chat https://decagon.ai",
				},
				resources: ["https://decagon.ai/pricing"],
			}),
			technologies,
		),
	);
	assert.deepEqual(found, []);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Front Chat",
			page: {
				resources: ["https://chat-assets.frontapp.com/v1/chat.bundle.js"],
			},
		},
		{
			name: "Salesforce Chat",
			page: {
				resources: [
					"https://anydesk.my.site.com/ESWLiveChatDeployment1746023403312/assets/js/bootstrap.min.js",
				],
			},
		},
		{
			name: "Salesforce Chat",
			page: { js: { embeddedservice_bootstrap: true } },
		},
		{
			name: "Salesforce Chat",
			page: {
				resources: [
					"https://c.la2c1.salesforceliveagent.com/content/g/deployment.js",
				],
			},
		},
		{
			name: "Amazon Connect",
			page: {
				resources: [
					"https://j25-cc-connect-instance-prod.my.connect.aws/connectwidget/static/amazon-connect-chat-interface-client.js",
				],
			},
		},
		{ name: "Amazon Connect", page: { js: { amazon_connect: true } } },
		{
			name: "iAdvize",
			page: { resources: ["https://halc.iadvize.com/iadvize.js"] },
		},
		{ name: "iAdvize", page: { js: { iAdvizeInterface: true } } },
		{
			name: "Octadesk",
			page: { resources: ["https://cdn.octadesk.com/embed.js"] },
		},
		{
			name: "Carrot quest",
			page: { resources: ["https://cdn.carrotquest.app/api.min.js"] },
		},
		{
			name: "Talkdesk",
			page: {
				resources: [
					"https://talkdeskchatsdk.talkdeskapp.com/v2/talkdeskchatsdk.js",
				],
			},
		},
		{
			name: "NiCE CXone",
			page: {
				resources: [
					"https://web-modules-de-na1.niceincontact.com/loader/1/loader.js",
				],
			},
		},
		{
			name: "NiCE CXone",
			page: {
				resources: [
					"https://home-e31.niceincontact.com/inContact/ChatClient/js/embed.min.js",
				],
			},
		},
		{
			name: "Yellow.ai",
			page: {
				resources: [
					"https://cdn.yellowmessenger.com/plugin/widget-v2/latest/dist/main.min.js",
				],
			},
		},
		{
			name: "Cobrowse",
			page: { resources: ["https://js.cobrowse.io/CobrowseIO.js"] },
		},
		{
			name: "Social Intents",
			page: {
				resources: ["https://www.socialintents.com/api/chat/siwidget.1.4.js"],
			},
		},
		{
			name: "UserVoice",
			page: {
				resources: ["https://widget.uservoice.com/6gNXXegDB6rtHARrNKRF8w"],
			},
		},
		{
			name: "Nuance Digital Engagement Platform",
			page: { js: { InqRegistry: true } },
		},
		{
			name: "Engageware",
			page: { resources: ["https://cdn.agentbot.net/core/latest/core.js"] },
		},
		{
			name: "ChatPlus",
			page: { resources: ["https://app.chatplus.jp/cp.js"] },
		},
		{
			name: "1mind",
			page: { resources: ["https://launcher.1mind.com/deployment-4d58nzjnkv"] },
		},
		{
			name: "Spara",
			page: { resources: ["https://app.spara.co/embed-qx6XUAM4W.js"] },
		},
		{
			name: "Dialogflow Messenger",
			page: {
				resources: [
					"https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js",
				],
			},
		},
		{
			name: "Verint",
			page: {
				resources: [
					"https://ucm-us.verint-cdn.com/files/sites/nih-gov/live/sdk.js",
				],
			},
		},
		{
			name: "Flipdesk",
			page: {
				resources: ["https://api.flipdesk.jp/chat_clients/flipdesk_chat.js"],
			},
		},
		{
			name: "Zalo",
			page: { resources: ["https://sp.zalo.me/plugins/sdk.js"] },
		},
		{
			name: "KARAKURI",
			page: { resources: ["https://shopch.karakuri.ai/api/chats/popup.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Front Chat",
			page: {
				resources: [
					"https://example.com/chat-assets.frontapp.com/v1/chat.bundle.js",
				],
			},
		},
		{
			name: "Front Chat",
			page: { resources: ["https://front.com/assets/app.js"] },
		},
		{
			name: "Salesforce Chat",
			page: {
				resources: [
					"https://d.la2c1.salesforceliveagent.com/chat/rest/System/MultiNoun.jsonp",
				],
			},
		},
		{
			name: "Salesforce Chat",
			page: {
				resources: [
					"https://example.com/anydesk.my.site.com/ESWLiveChatDeployment1746023403312/assets/js/bootstrap.min.js",
				],
			},
		},
		{
			name: "Salesforce Chat",
			page: { resources: ["https://www.salesforce.com/assets/app.js"] },
		},
		{
			name: "Amazon Connect",
			page: {
				resources: [
					"https://example.com/j25-cc-connect-instance-prod.my.connect.aws/connectwidget/static/amazon-connect-chat-interface-client.js",
				],
			},
		},
		{
			name: "Amazon Connect",
			page: { resources: ["https://aws.amazon.com/assets/app.js"] },
		},
		{
			name: "iAdvize",
			page: { resources: ["https://example.com/halc.iadvize.com/iadvize.js"] },
		},
		{
			name: "iAdvize",
			page: { resources: ["https://www.iadvize.com/assets/app.js"] },
		},
		{
			name: "Octadesk",
			page: { resources: ["https://example.com/cdn.octadesk.com/embed.js"] },
		},
		{
			name: "Octadesk",
			page: { resources: ["https://www.octadesk.com/assets/app.js"] },
		},
		{
			name: "Carrot quest",
			page: {
				resources: ["https://example.com/cdn.carrotquest.app/api.min.js"],
			},
		},
		{
			name: "Carrot quest",
			page: { resources: ["https://www.carrotquest.io/assets/app.js"] },
		},
		{
			name: "Talkdesk",
			page: {
				resources: [
					"https://example.com/talkdeskchatsdk.talkdeskapp.com/v2/talkdeskchatsdk.js",
				],
			},
		},
		{
			name: "Talkdesk",
			page: { resources: ["https://www.talkdesk.com/assets/app.js"] },
		},
		{
			name: "NiCE CXone",
			page: {
				resources: [
					"https://example.com/web-modules-de-na1.niceincontact.com/loader/1/loader.js",
				],
			},
		},
		{
			name: "NiCE CXone",
			page: { resources: ["https://www.nice.com/assets/app.js"] },
		},
		{
			name: "Yellow.ai",
			page: {
				resources: [
					"https://example.com/cdn.yellowmessenger.com/plugin/widget-v2/latest/dist/main.min.js",
				],
			},
		},
		{
			name: "Yellow.ai",
			page: { resources: ["https://yellow.ai/assets/app.js"] },
		},
		{
			name: "Cobrowse",
			page: { resources: ["https://example.com/js.cobrowse.io/CobrowseIO.js"] },
		},
		{
			name: "Cobrowse",
			page: { resources: ["https://cobrowse.io/assets/app.js"] },
		},
		{
			name: "Social Intents",
			page: {
				resources: [
					"https://example.com/www.socialintents.com/api/chat/siwidget.1.4.js",
				],
			},
		},
		{
			name: "Social Intents",
			page: { resources: ["https://www.socialintents.com/assets/app.js"] },
		},
		{
			name: "UserVoice",
			page: {
				resources: [
					"https://example.com/widget.uservoice.com/6gNXXegDB6rtHARrNKRF8w",
				],
			},
		},
		{
			name: "UserVoice",
			page: { resources: ["https://uservoice.com/assets/app.js"] },
		},
		{
			name: "Nuance Digital Engagement Platform",
			page: { resources: ["https://learn.microsoft.com/assets/app.js"] },
		},
		{
			name: "Engageware",
			page: {
				resources: ["https://example.com/cdn.agentbot.net/core/latest/core.js"],
			},
		},
		{
			name: "Engageware",
			page: { resources: ["https://engageware.com/assets/app.js"] },
		},
		{
			name: "ChatPlus",
			page: { resources: ["https://example.com/app.chatplus.jp/cp.js"] },
		},
		{
			name: "ChatPlus",
			page: { resources: ["https://chatplus.jp/assets/app.js"] },
		},
		{
			name: "1mind",
			page: {
				resources: [
					"https://example.com/launcher.1mind.com/deployment-4d58nzjnkv",
				],
			},
		},
		{
			name: "1mind",
			page: { resources: ["https://www.1mind.com/assets/app.js"] },
		},
		{
			name: "Spara",
			page: {
				resources: ["https://example.com/app.spara.co/embed-qx6XUAM4W.js"],
			},
		},
		{
			name: "Spara",
			page: { resources: ["https://www.spara.com/assets/app.js"] },
		},
		{
			name: "Dialogflow Messenger",
			page: {
				resources: [
					"https://www.gstatic.com/recaptcha/releases/abc/recaptcha__en.js",
				],
			},
		},
		{
			name: "Dialogflow Messenger",
			page: {
				resources: [
					"https://example.com/www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js",
				],
			},
		},
		{
			name: "Dialogflow Messenger",
			page: { resources: ["https://docs.cloud.google.com/assets/app.js"] },
		},
		{
			name: "Verint",
			page: {
				resources: [
					"https://example.com/ucm-us.verint-cdn.com/files/sites/nih-gov/live/sdk.js",
				],
			},
		},
		{
			name: "Verint",
			page: { resources: ["https://www.verint.com/assets/app.js"] },
		},
		{
			name: "Flipdesk",
			page: {
				resources: [
					"https://example.com/api.flipdesk.jp/chat_clients/flipdesk_chat.js",
				],
			},
		},
		{
			name: "Flipdesk",
			page: { resources: ["https://materialdigital.jp/assets/app.js"] },
		},
		{
			name: "Zalo",
			page: { resources: ["https://example.com/sp.zalo.me/plugins/sdk.js"] },
		},
		{
			name: "Zalo",
			page: { resources: ["https://developers.zalo.me/assets/app.js"] },
		},
		{
			name: "KARAKURI",
			page: { resources: ["https://analytics.karakuri.ai/v1/analytics.js"] },
		},
		{
			name: "KARAKURI",
			page: {
				resources: [
					"https://example.com/shopch.karakuri.ai/api/chats/popup.js",
				],
			},
		},
		{
			name: "KARAKURI",
			page: { resources: ["https://karakuri.ai/assets/app.js"] },
		},
	];
	for (const { name, page: overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(
			!found.includes(name),
			`${name} from ${JSON.stringify(overrides)}`,
		);
	}
});

test("Channel Talk and Glance, from their scripts", () => {
	finds([
		{
			name: "Channel Talk",
			page: { resources: ["https://cdn.channel.io/plugin/ch-plugin-web.js"] },
		},
		{
			name: "Channel Talk",
			page: {
				resources: [
					"https://api.channel.io/front/app/shopify/plugin-key?shopHost=chiikawa.myshopify.com",
				],
			},
		},
		{ name: "Channel Talk", page: { js: { ChannelIO: true } } },
		{
			name: "Glance",
			page: {
				resources: [
					"https://www.glancecdn.net/cobrowse/CobrowseJS.ashx?group=19921&site=production",
				],
			},
		},
		{ name: "Glance", page: { js: { "GLANCE.VERSION": true } } },
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "Channel Talk",
			page: { resources: ["https://channel.io/logo.svg"] },
		},
		{
			name: "Glance",
			page: { resources: ["https://www.glance.cx/hubfs/logo.png"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
