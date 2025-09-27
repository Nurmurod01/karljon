import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { BotService } from './bot.service';
import { BotUpdate } from './bot.update';

@Module({
  imports: [
    TelegrafModule.forRoot({
      token: '7100556249:AAFPWi_i74ZYzn3Y-6JAm-BNVzZ_JGOV1Ak',
    }),
  ],
  providers: [BotService, BotUpdate],
})
export class BotModule {}
