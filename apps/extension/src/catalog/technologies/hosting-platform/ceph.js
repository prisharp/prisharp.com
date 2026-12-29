export default {
	id: "ceph",
	name: "Ceph",
	website: "https://ceph.io/en/",
	category: "Hosting platform",
	signals: [
		// Sent by the RADOS Gateway, Ceph's object storage
		{ header: ["x-rgw-object-type", /./] },
	],
};
