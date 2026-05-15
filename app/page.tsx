"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Card from "../components/card";

type CardItem = {
  id: string;
  title: string;
  subtitle?: string;
  done: boolean;
};

type PersistedState = {
  dayKey: string;
  cards: CardItem[];
};

const STORAGE_KEY = "dailyweb-card-list";

const initialCards: CardItem[] = [
  { id: "1", title: "Morning Stretches", done: false },
  { id: "2", title: "Breakfast Meal", done: false },
  { id: "3", title: "Brush Teeth (Morning)", done: false },
  { id: "4", title: "Wash Face", done: false },
  { id: "5", title: "Lunch Meal", done: false },
  {
    id: "6",
    title: "Hobby Time",
    subtitle: "Spend 15+ minutes on a hobby.",
    done: false,
  },
  { id: "7", title: "Have a conversation with someone.", done: false },
  { id: "8", title: "Go on a walk", done: false },
  { id: "9", title: "Exercise", done: false },
  { id: "10", title: "Dinner Meal", done: false },
  { id: "11", title: "Clean Up", done: false },
  { id: "12", title: "Shower", done: false },
  { id: "13", title: "Brush Teeth (Night)", done: false },
  {
    id: "14",
    title: "Read something",
    subtitle:
      "Just for 5 minutes is great! Could be a book, news or other article, etc.",
    done: false,
  },
  {
    id: "15",
    title: "write something",
    subtitle:
      "Just a couple sentences is alright. Journal, Write a story, Brain-Dump, etc.",
    done: false,
  },
  { id: "16", title: "Meditate", done: false },
];

function getOrdinalSuffix(day: number) {
  if (day >= 11 && day <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

function getDayKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

function mergeWithInitial(saved: CardItem[]) {
  const doneMap = new Map(saved.map((card) => [card.id, card.done]));
  return initialCards.map((card) => ({
    ...card,
    done: doneMap.get(card.id) ?? false,
  }));
}

function loadInitialCards() {
  if (typeof window === "undefined") {
    return initialCards;
  }

  const currentDayKey = getDayKey(new Date());

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialCards;

    const parsed = JSON.parse(raw) as PersistedState;

    if (parsed.dayKey === currentDayKey && Array.isArray(parsed.cards)) {
      return mergeWithInitial(parsed.cards);
    }
  } catch {
    return initialCards;
  }

  return initialCards;
}

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export default function Home() {
  const isClient = useIsClient();
  const [cards, setCards] = useState<CardItem[]>(loadInitialCards);
  const [dayKey, setDayKey] = useState(() => getDayKey(new Date()));

  const todaysDate = useMemo(() => {
    const today = new Date();
    const day = today.getDate();

    return (
      today.toLocaleDateString("en-US", { weekday: "long" }) +
      ", " +
      today.toLocaleDateString("en-US", { month: "long" }) +
      " " +
      day +
      getOrdinalSuffix(day) +
      ", " +
      today.getFullYear()
    );
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentDayKey = getDayKey(new Date());

      setDayKey((prev) => {
        if (prev !== currentDayKey) {
          setCards(initialCards);
          return currentDayKey;
        }
        return prev;
      });
    }, 60 * 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const payload: PersistedState = { dayKey, cards };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [cards, dayKey, isClient]);

  function toggle(id: string) {
    setCards((current) =>
      current.map((card) =>
        card.id === id ? { ...card, done: !card.done } : card,
      ),
    );
  }

  if (!isClient) {
    return (
      <div className="min-h-screen">
        <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-3 py-2">
          <div className="mx-auto my-2 h-11 w-72 animate-pulse rounded-xl bg-[#DFF4FF]/70" />
          <div className="flex-1 min-h-0 space-y-3 overflow-y-auto px-1 pb-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-16 animate-pulse rounded-xl border border-[#EADFAE] bg-[#FFFDF5]"
              />
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-3 py-2">
        <p className="mx-auto my-2 rounded-xl bg-[#DFF4FF] px-4 py-2 text-center text-2xl font-bold text-[#0B3B5A]">
          {todaysDate}
        </p>

        <div className="flex-1 min-h-0 overflow-y-auto px-1 pb-3">
          <ul className="space-y-3">
            {cards.map((card) => (
              <li key={card.id}>
                <Card
                  id={card.id}
                  title={card.title}
                  subtitle={card.subtitle}
                  done={card.done}
                  onToggle={toggle}
                />
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}