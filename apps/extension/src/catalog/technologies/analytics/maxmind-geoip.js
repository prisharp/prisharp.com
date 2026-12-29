export default {
	id: "maxmind-geoip",
	name: "MaxMind GeoIP",
	website: "https://www.maxmind.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/(?:geoip-js\.com|js\.maxmind\.com)\/js\/apis\/geoip2\// },
	],
};
