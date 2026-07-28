const {
    Client,
    GatewayIntentBits,
    Events,
    REST,
    Routes,
    SlashCommandBuilder
} = require('discord.js');

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages
    ]
});

const commands = [
    new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong!'),

    new SlashCommandBuilder()
        .setName('hello')
        .setDescription('ترحيب بالمستخدم'),

    new SlashCommandBuilder()
        .setName('help')
        .setDescription('معلومات السيرفر')
].map(command => command.toJSON());

async function registerCommands() {
    try {
        const rest = new REST({ version: '10' }).setToken(TOKEN);

        await rest.put(
            Routes.applicationCommands(CLIENT_ID),
            { body: commands }
        );

        console.log('✅ Slash commands registered.');
    } catch (error) {
        console.error(error);
    }
}

client.once(Events.ClientReady, async readyClient => {
    console.log(`✅ Logged in as ${readyClient.user.tag}`);
    await registerCommands();
});

client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    switch (interaction.commandName) {
        case 'ping':
            await interaction.reply('🏓 Pong!');
            break;

        case 'hello':
            await interaction.reply(
                `👋 أهلاً وسهلاً ${interaction.user.username}`
            );
            break;

        case 'server':
            await interaction.reply(
                `📌 اسم السيرفر: ${interaction.guild.name}\n👥 عدد الأعضاء: ${interaction.guild.memberCount}`
            );
            break;
    }
});

client.login(TOKEN);
