"use client";

import { useState } from "react";

/**
 * true з першого відкриття і назавжди: шторку монтують лише тоді. Закриті Radix-шторки в кожній
 * з 24 карток списку подвоювали гідратацію й перемальовувались після неї (TBT), а лишаючись
 * змонтованою після закриття, шторка зберігає анімацію закриття.
 */
export const useOpenedOnce = (open: boolean) => {
  const [opened, setOpened] = useState(open);
  if (open && !opened) setOpened(true);
  return opened || open;
};
