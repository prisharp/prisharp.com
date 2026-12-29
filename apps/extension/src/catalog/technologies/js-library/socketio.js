export default {
	id: "socketio",
	name: "Socket.IO",
	website: "https://socket.io",
	npm: "socket.io-client",
	category: "JS library",
	unless: [{ resource: /\/\/cdn\.engagement\.coremedia\.cloud\// }],
	signals: [
		// CoreMedia's engagement script carries a copy
		{ js: "io.Manager" },
		{ js: "io.managers" },
		{ js: "io.SocketNamespace" },
	],
};
