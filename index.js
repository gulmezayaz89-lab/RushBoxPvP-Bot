require('dotenv').config();

const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

async function updatePlayers() {
    try {
        console.log("Minecraft sunucusu kontrol ediliyor...");

        const response = await fetch(
            'https://api.mc-status.com/v1/status/java/rushboxpvp.aternos.me'
        );

        const data = await response.json();

        console.log("Sunucu Online:", data.online);

        if (!data.online) {
            client.user.setActivity('Sunucu Kapali', {
                type: ActivityType.Playing
            });
            return;
        }

        const online = data.players.online;
        const max = data.players.max;

        console.log(`Oyuncular: ${online}/${max}`);

        client.user.setActivity(`Oyuncular: ${online}/${max}`, {
            type: ActivityType.Playing
        });

    } catch (error) {
        console.log('Hata:', error.message);
    }
}

client.once('ready', () => {
    console.log('RushBoxPvP Bot Aktif!');

    updatePlayers();
    setInterval(updatePlayers, 30000);
});

client.login(process.env.BOT_TOKEN);