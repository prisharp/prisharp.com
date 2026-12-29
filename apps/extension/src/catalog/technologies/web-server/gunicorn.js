export default {
	id: "gunicorn",
	name: "Gunicorn",
	website: "https://gunicorn.org",
	category: "Web server",
	signals: [{ header: ["server", /^gunicorn(?:\/([\d.]+))?/] }],
};
