import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Globe, Utensils, Sparkles, Calendar } from 'lucide-react';
import './styles.css';

interface Props {
  onNext: () => void;
}

const CARDS = [
  {
    title: 'ТАЙНА ЗИМНЕГО СОЛНЦЕСТОЯНИЯ',
    emoji: '☀️',
    icon: <Sun size={22} />,
    text: `В декабре в Северном полушарии наступает зимнее солнцестояние — самая длинная ночь и самый короткий световой день года.

После него Солнце словно начинает возвращаться, а дни постепенно становятся длиннее.

Для многих древних народов это было символом возрождения, надежды и победы света над тьмой.

Именно поэтому конец декабря во многих культурах наполнен праздниками света и обновления.`,
  },
  {
    title: 'ДЕНЬ РОЖДЕНИЯ ДРЕВНИХ БОГОВ?',
    emoji: '🌞',
    icon: <Sparkles size={22} />,
    text: `В разных культурах конец декабря связывали с рождением богов и солнечных символов. Эта дата казалась особенной: после самой длинной ночи года Солнце словно возвращалось к людям.

С 25 декабря связывают древнеримский праздник Непобедимого Солнца — Sol Invictus. В легендах и традициях разных народов этот день становился символом света, возрождения и новой надежды.

И в этом есть своя маленькая историческая тайна: конец декабря будто каждый год напоминает нам, что даже после самой тёмной ночи обязательно приходит свет.`,
  },
  {
    title: 'КАК ПРАЗДНУЮТ 25 ДЕКАБРЯ В МИРЕ',
    emoji: '🌍',
    icon: <Globe size={22} />,
    text: `25 декабря в разных уголках планеты имеет совершенно разное значение!

Пакистан:
День рождения основателя страны Мухаммада Али Джинны. Он совпадает с Рождеством и является государственным праздником.

Индия:
День благого управления — Good Governance Day. Он приурочен ко дню рождения бывшего премьер-министра Атал Бихари Ваджпаи.

Многие страны мира:
Рождество — праздник, который объединяет миллионы семей, независимо от того, отмечают ли они его как религиозное событие или как культурную традицию.`,
  },
  {
    title: '🎄 Почему одни празднуют 25 декабря, а другие 7 января?',
    emoji: '📅',
    icon: <Calendar size={22} />,
    illustration: true,
    text: `А вот здесь начинается самое интересное!

На самом деле и те и другие празднуют Рождество 25 декабря. Просто используют разные календари!

Когда-то люди жили по старому юлианскому календарю. Позже появился более точный григорианский. Между ними постепенно образовалась разница в 13 дней.

Поэтому 25 декабря по старому календарю сегодня приходится на 7 января по новому.

Например, в Греции Рождество отмечают 25 декабря, а в России и Сербии — 7 января.

Получается, праздник один и тот же, просто даты на календаре разные. Вот такая маленькая загадка времени!`,
  },
  {
    title: 'А ТЕПЕРЬ САМОЕ ЗАБАВНОЕ!',
    emoji: '😂',
    icon: <Utensils size={22} />,
    text: `Оказывается, у 25 декабря есть даже совершенно необычные праздничные поводы!

Национальный день тыквенного пирога — National Pumpkin Pie Day. Особенно популярен этот десерт в США.

День без буквы L — A'Phabet Day или No L Day. Забавная игра слов, связанная с написанием Noël.

И, конечно, Рождество — праздник подарков, вкусной еды, семейного тепла и волшебной атмосферы.`,
  },
];

export default function December25Scene({ onNext }: Props) {
  const [step, setStep] = useState(0);
  const total = CARDS.length + 2; // intro + cards + final

  const goNext = () => setStep((s) => Math.min(s + 1, total - 1));

  return (
    <div className="dec25">
      <div className="dec25__bg" />
      <div className="dec25__stars" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i} className="dec25__star" style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 90}%`,
            animationDelay: `${(i % 8) * 0.4}s`,
            fontSize: `${6 + (i % 3) * 3}px`,
          }}>✦</span>
        ))}
      </div>
      <div className="dec25__snow" aria-hidden="true">
        {Array.from({ length: 22 }).map((_, i) => (
          <span key={i} className="dec25__flake" style={{
            left: `${(i * 41 + 7) % 100}%`,
            animationDelay: `${(i % 6) * 0.9}s`,
            animationDuration: `${7 + (i % 4) * 1.5}s`,
            fontSize: `${10 + (i % 4) * 4}px`,
          }}>❄</span>
        ))}
      </div>
      <div className="dec25__sun" aria-hidden="true" />

      <div className="dec25__content">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="intro"
              className="dec25__intro"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="dec25__title">А ты знала, что 25 декабря — одна из самых интересных дат в календаре?</h1>
              <p className="dec25__text">
                За этой датой скрывается гораздо больше, чем просто праздник. Здесь переплелись
                древние традиции, движение Солнца, история разных народов и даже несколько очень
                необычных праздников!
              </p>
              <button className="dec25__btn" onClick={goNext}>Дальше →</button>
            </motion.div>
          )}

          {step >= 1 && step <= CARDS.length && (
            <motion.div
              key={`card-${step}`}
              className="dec25__card"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="dec25__cardhead">
                <span className="dec25__cardemoji">{CARDS[step - 1].emoji}</span>
                <span className="dec25__cardicon">{CARDS[step - 1].icon}</span>
              </div>
              <h2 className="dec25__cardtitle">{CARDS[step - 1].title}</h2>
              <div className="dec25__cardtext">
                {CARDS[step - 1].text.split('\n\n').map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {CARDS[step - 1].illustration && (
                <div className="dec25__calendars" aria-hidden="true">
                  <div className="dec25__calendar">
                    <div className="dec25__calendar-head">Старый календарь</div>
                    <div className="dec25__calendar-date">25</div>
                    <div className="dec25__calendar-month">декабря</div>
                  </div>
                  <div className="dec25__calendar-sep">✦</div>
                  <div className="dec25__calendar">
                    <div className="dec25__calendar-head">Новый календарь</div>
                    <div className="dec25__calendar-date">7</div>
                    <div className="dec25__calendar-month">января</div>
                  </div>
                </div>
              )}
              <div className="dec25__cardfoot">
                <span className="dec25__progress">{step} / {CARDS.length}</span>
                <button className="dec25__btn" onClick={goNext}>
                  Дальше →
                </button>
              </div>
            </motion.div>
          )}

          {step === total - 1 && (
            <motion.div
              key="final"
              className="dec25__final"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="dec25__finaltitle">Вот такая необычная дата — 25 декабря!</h2>
              <p className="dec25__text">
                История, Солнце, древние легенды, традиции разных стран и даже тыквенный пирог.
              </p>
              <p className="dec25__text">
                А знаешь, что самое прекрасное?
              </p>
              <p className="dec25__highlight">
                Среди всех этих событий сегодня есть ещё один очень важный повод для праздника...
              </p>
              <p className="dec25__highlight dec25__highlight--big">
                ПОТОМУ ЧТО СЕГОДНЯ РОДИЛАСЬ ТЫ! ❤️
              </p>
              <p className="dec25__text">
                Ну а теперь хватит историй...
              </p>
              <p className="dec25__text">
                У меня для тебя остались ещё обнимашки!
              </p>
              <button className="dec25__btn dec25__btn--final" onClick={onNext}>
                ПОЛУЧИТЬ ОБНИМАШКИ ❤️
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}