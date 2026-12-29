export default {
	id: "engageware",
	name: "Engageware",
	website: "https://engageware.com",
	category: "Customer support",
	signals: [
		// AgentBot, the chatbot it got with Aivo
		{ resource: /\/\/cdn\.agentbot\.net\/core\/\w+\/core\.js/ },
	],
};
