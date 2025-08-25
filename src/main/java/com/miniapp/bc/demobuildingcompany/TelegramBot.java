package com.miniapp.bc.demobuildingcompany;

import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.telegram.telegrambots.bots.TelegramLongPollingBot;
import org.telegram.telegrambots.meta.TelegramBotsApi;
import org.telegram.telegrambots.meta.api.methods.send.SendMessage;
import org.telegram.telegrambots.meta.api.objects.Update;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.InlineKeyboardMarkup;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.buttons.InlineKeyboardButton;
import org.telegram.telegrambots.meta.api.objects.webapp.WebAppInfo;
import org.telegram.telegrambots.meta.exceptions.TelegramApiException;
import org.telegram.telegrambots.updatesreceivers.DefaultBotSession;

import java.util.List;

@Component
public class TelegramBot extends TelegramLongPollingBot {

    @Override
    public String getBotUsername() {
        return "dHsmRERftrqezWut";  // заменить на имя бота
    }

    @Override
    public String getBotToken() {
        return "8301030254:AAHIe_diheaMqmu5rabx3iuQw9bx1oo5f8A";     // заменить на токен
    }

    @EventListener(ApplicationReadyEvent.class)
    public void registerBot() throws Exception {
        TelegramBotsApi api = new TelegramBotsApi(DefaultBotSession.class);
        api.registerBot(this);
    }

    @Override
    public void onUpdateReceived(Update update) {
        System.out.println("update received:");
        if (update.hasMessage() && update.getMessage().hasText()) {
            long chatId = update.getMessage().getChatId();
            if (update.getMessage().getText().equals("/start")) {
                sendMiniAppButton(chatId);
            }
        }
    }

    private void sendMiniAppButton(long chatId) {
        InlineKeyboardButton button = new InlineKeyboardButton();
        button.setText("Открыть MiniApp");
        button.setWebApp(new WebAppInfo("https://d26d861d708ca899e1195772c21d259b.serveo.net")); // HTTPS обязательно

        InlineKeyboardMarkup markup = new InlineKeyboardMarkup();
        markup.setKeyboard(List.of(List.of(button)));

        SendMessage msg = new SendMessage();
        msg.setChatId(chatId);
        msg.setText("Нажмите кнопку, чтобы открыть Mini App:");
        msg.setReplyMarkup(markup);

        try {
            execute(msg);
        } catch (TelegramApiException e) {
            e.printStackTrace();
        }
    }
}