import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';

const init = () =>{
    createChat({
	webhookUrl: 'https://parakeet-comic-fairly.ngrok-free.app/webhook/5fd21718-f7c7-4c96-968d-d307ffdbc0d5/chat',
	webhookConfig: {
		method: 'POST',
		headers: {}
	},
	target: '#n8n-chat',
	mode: 'window',
	chatInputKey: 'chatInput',
	chatSessionKey: 'sessionId',
	loadPreviousSession: true,
	metadata: {},
	showWelcomeScreen: false,
	defaultLanguage: 'en',
	initialMessages: [
		' 👋היי ',
		'איך אני יכול לעזור לך עם הבעיה בטלפון?'
	],
	i18n: {
		en: {
			title: 'צאט תיקון טלפונים',
			subtitle: "Start a chat. We're here to help you 24/7.",
			footer: '',
			getStarted: 'New Conversation',
			inputPlaceholder: 'כתוב את שאלתך...',
		},
	},
	enableStreaming: false,
});
}

init();