export default {
	id: "mautic",
	name: "Mautic",
	website: "https://mautic.org",
	category: "Analytics",
	// each company runs its own copy, on its own host: its snippet names the
	// function that sends a visit
	signals: [{ js: "MauticTrackingObject" }],
};
