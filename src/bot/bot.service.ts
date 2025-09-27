import { Injectable } from '@nestjs/common';
import { Context, NarrowedContext } from 'telegraf';
import { Message, Update } from 'telegraf/types';

@Injectable()
export class BotService {
  // Admin chat ID
  private readonly adminId = 5557434160;

  // Userdan admin'ga xabar yuborish
  async forwardToAdmin(
    ctx: NarrowedContext<
      Context<Update>,
      Update.MessageUpdate & { message: Message.TextMessage }
    >,
  ) {
    const user = ctx.from;
    const text = ctx.message.text;

    function escapeHtml(text: string | undefined): string {
      if (!text) return '';
      return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
    // Helper to escape MarkdownV2 special chars
    function escapeMarkdownV2(text: string): string {
      return text.replace(/([_*\[\]()~`>#+\-=|{}.!\\])/g, '\\$1');
    }

    try {
      await ctx.telegram.sendMessage(
        this.adminId,
        `📩 Yangi xabar!\n\n` +
          `👤 User: ${escapeHtml(user.first_name)} (${escapeHtml(user.username ?? "username yo'q")})\n` +
          `🆔 ID: <code>${String(user.id)}</code>\n\n` +
          `✉️: ${escapeHtml(text)}`,
        {
          parse_mode: 'HTML',
        },
      );
    } catch (error) {
      console.error("Admin'ga xabar yuborishda xatolik:", error);
      throw error;
    }
  }

  // Admin'dan userga javob yuborish
  async sendToUser(ctx: Context) {
    if (!ctx.message || !('text' in ctx.message)) {
      return ctx.reply('❌ Faqat matnli xabarlarga javob berish mumkin');
    }

    const text = ctx.message.text;
    const parts = text.split(' ');

    // /reply ni olib tashlaymiz
    parts.shift();

    if (parts.length < 2) {
      return ctx.reply('❌ Foydalanish: /reply <userId> <xabar>');
    }

    const userId = parts[0];
    const message = parts.slice(1).join(' ');
    console.log(userId, message);

    if (!/^\d+$/.test(userId)) {
      return ctx.reply("❌ User ID raqam bo'lishi kerak");
    }

    try {
      await ctx.telegram.sendMessage(
        Number(userId),
        `📨 Admin javobi:\n\n${message}`,
      );
      await ctx.reply('✅ Xabar userga muvaffaqiyatli yuborildi!');
    } catch (error) {
      console.error('Userga xabar yuborishda xatolik:', error);
      await ctx.reply(
        '⚠️ Userga xabar yuborishda xatolik yuz berdi. User bot bilan muloqot qilmagandir.',
      );
    }
  }
}
