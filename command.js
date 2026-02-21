import { REST, Routes } from 'discord.js';

const commands = [
  {
    name: 'ping',
    description: 'Replies with Pong!',
  },
];

const rest = new REST({ version: '10' }).setToken('MTQ3NDU3NzQ3MDg0NDgzNDAzNw.G40OuP.ERQrF4AIOxBRXGbQcFDJBtaF_mSH-BAnS8zOHQ');

try {
  console.log('Started refreshing application (/) commands.');

  await rest.put(Routes.applicationCommands('1474577470844834037'), { body: commands });

  console.log('Successfully reloaded application (/) commands.');
} catch (error) {
  console.error(error);
}