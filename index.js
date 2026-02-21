import { Client, Events, GatewayIntentBits } from 'discord.js';

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

client.on('messageCreate', (message) => {
    if(message.author.bot) return;
    if(message.content.startsWith('create')){
        const url = message.content.split('create')[1];
        message.reply('Short URL generated for' + url);
    }
    message.reply('Hii! from Bot');
    console.log(message);
});

client.on('interactionCreate', (interaction) => {
    interaction.reply('pong!!!');
    console.log(interaction);
});

client.login('MTQ3NDU3NzQ3MDg0NDgzNDAzNw.G40OuP.ERQrF4AIOxBRXGbQcFDJBtaF_mSH-BAnS8zOHQ');
