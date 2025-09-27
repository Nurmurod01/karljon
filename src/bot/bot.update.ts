import { Ctx, Message, Start, Update, Command, On } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import type { NarrowedContext } from 'telegraf';
import {
  Update as TelegrafUpdate,
  Message as TelegrafMessage,
} from 'telegraf/types';
import { BotService } from './bot.service';

@Update()
export class BotUpdate {
  constructor(private readonly botService: BotService) {}

  @Start()
  async onStart(@Ctx() ctx: Context) {
    await ctx.reply(
      "👋 Salom! Admin bilan bog'lanishingiz mumkin.\nXabaringizni yozib yuboring, men uni admin'ga yetkazaman.",
    );
  }

  @Command('reply')
  async onReply(@Ctx() ctx: Context) {
    const adminId = 5557434160;

    if (!ctx.from || ctx.from.id !== adminId) {
      return ctx.reply('❌ Bu buyruqdan faqat admin foydalana oladi!');
    }

    await this.botService.sendToUser(ctx);
  }

  @On('text')
  async onMessage(
    @Ctx()
    ctx: NarrowedContext<
      Context<TelegrafUpdate>,
      TelegrafUpdate.MessageUpdate & { message: TelegrafMessage.TextMessage }
    >,
  ) {
    if (ctx.message.text.startsWith('/reply')) {
      const adminId = 5557434160;

      if (!ctx.from || ctx.from.id !== adminId) {
        return ctx.reply('❌ Bu buyruqdan faqat admin foydalana oladi!');
      }

      console.log('Admin tasdiqlandi, xabar yuborilmoqda...');
      await this.botService.sendToUser(ctx);
      return;
    }

    try {
      await this.botService.forwardToAdmin(ctx);
      await ctx.reply(
        "✅ Xabaringiz admin'ga yuborildi. Javobini shu yerdan olasiz.",
      );
    } catch (error) {
      await ctx.reply(
        "⚠️ Xabarni yuborishda xatolik yuz berdi. Keyinroq urinib ko'ring.",
      );
    }
  }
}
