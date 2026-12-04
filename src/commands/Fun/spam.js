const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder(/)
        .setName('repeat')
        .setDescription('Safely repeats a message up to 5 times.')
        // Restricts the command to Administrators right in Discord's UI
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addIntegerOption(option =>
            option
                .setName('count')
                .setDescription('Number of times to repeat (1 to 5)')
                .setMinValue(1)
                .setMaxValue(5)
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName('message')
                .setDescription('The text you want the bot to send')
                .setRequired(true)
        ),

    async execute(interaction) {
        const count = interaction.options.getInteger('count');
        const textToSend = interaction.options.getString('message');

        // Acknowledge the slash command privately so Discord doesn't show "The application did not respond"
        await interaction.reply({ content: `Sending "${textToSend}" ${count} time(s)...`, ephemeral: true });

        // Send messages safely with a 1-second delay
        for (let i = 0; i < count; i++) {
            await interaction.channel.send(textToSend);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    },
};
