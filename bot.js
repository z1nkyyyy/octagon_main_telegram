const TelegramBot = require('node-telegram-bot-api');

const token = '8731049821:AAGjm8tGfGmOGrsXHY0fK8sQdlXB4kF2CoM';

const bot = new TelegramBot(token, {
    polling: true
});

bot.onText(/\/start/, (msg) => {

    bot.sendMessage(
        msg.chat.id,
        'Привет, Октагон!'
    );

});