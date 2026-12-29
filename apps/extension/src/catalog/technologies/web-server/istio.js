export default {
	id: "istio",
	name: "Istio",
	website: "https://istio.io",
	category: "Web server",
	implies: ["envoy"],
	signals: [{ header: ["server", /^istio-envoy$/] }],
};
