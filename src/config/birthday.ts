export interface BirthdayConfig {
  recipientName: string;
  senderName: string;
  introSubtitle: string;
  introTitle: string;
  introQuestion: string;
  openButton: string;
  openHint: string;
  mainHeading: string;
  message: string;
  finalWish: string;
  hugButton: string;
  hugReaction: string;
  audioSrc: string;
  sceneDurations: {
    explosion: number;
    celebration: number;
    cake: number;
    message: number;
  };
}

const config: BirthdayConfig = {
  recipientName: 'Любимая, Алёнушка',
  senderName: 'Только твой...',
  introSubtitle: 'Алёнушка !',
  introTitle: 'У меня для тебя кое-что особенное!',
  introQuestion: 'Готова получить свой сюрприз?',
  openButton: 'ОТКРЫТЬ СЮРПРИЗ',
  openHint: 'Нажми и приготовься улыбнуться ❤️',
  mainHeading: 'С ДНЁМ РОЖДЕНИЯ, МОЯ ДОРОГАЯ!',
  message: `Моё солнышко !

Сегодня твой особенный день, и я хочу пожелать тебе замечательного настроения, искренних улыбок, исполнения самых заветных желаний и невероятных моментов.

Пусть каждый день приносит радость, пусть глаза всегда излучают любовь, заботу и тепло.

Спасибо тебе за то, что ты есть в моей жизни.

Я тебя люблю! ❤️`,
  finalWish: 'Ты — мой любимый и дорогой человечек ❤️',
  hugButton: 'ОБНИМАЮ ТЕБЯ',
  hugReaction: 'И я тебя обнимаю крепко-крепко! ❤️',
  audioSrc: 'audio/birthday.mp3',
  sceneDurations: {
    explosion: 2600,
    celebration: 5000,
    cake: 7000,
    message: 6000,
  },
};

export default config;