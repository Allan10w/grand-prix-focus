import { F1Content } from "../types";

const FOCUS_MESSAGES: F1Content[] = [
  { type: 'quote', text: "Leave me alone, I know what I'm doing.", source: "Kimi Räikkönen" },
  { type: 'strategy', text: "Head down. Long run ahead. Stay focused.", source: "Race Engineer" },
  { type: 'quote', text: "Being second is to be the first of the ones who lose.", source: "Ayrton Senna" },
  { type: 'strategy', text: "It's lights out and away we go!", source: "Commentary" },
  { type: 'quote', text: "I've always believed that you should never, ever give up...", source: "Michael Schumacher" },
  { type: 'strategy', text: "Mode Push. Maximum pace.", source: "Race Engineer" },
  { type: 'quote', text: "Still I Rise.", source: "Lewis Hamilton" },
  { type: 'strategy', text: "Gap to deadline is closing. Push push.", source: "Team Principal" },
  { type: 'quote', text: "To finish first, you must first finish.", source: "Juan Manuel Fangio" },
  { type: 'strategy', text: "Focus. We are racing for the win.", source: "Toto Wolff" },
  { type: 'strategy', text: "Keep your head down, D-R-S enabled.", source: "Race Engineer" }
];

// Pit Stop (Short Break) - Fun History Trivia
const PIT_STOP_TRIVIA: F1Content[] = [
  { type: 'trivia', text: "Remember Canada 2011? Button went last to first. Took 4 hours. Crazy race.", source: "Team Gossip" },
  { type: 'trivia', text: "Did you know in 2004 Schumacher won the French GP on a 4-stop strategy? Genius.", source: "Strategist" },
  { type: 'trivia', text: "Refueling was banned in 2010. Pit stops went from 8 seconds to 2 seconds. Blink and you miss it.", source: "Mechanic" },
  { type: 'trivia', text: "James Hunt once won the championship and celebrated with... well, let's just say a lot of partying.", source: "Historian" },
  { type: 'trivia', text: "The 2005 US Grand Prix only had 6 cars start. Michelin tyres failed. What a disaster.", source: "Veteran" },
  { type: 'trivia', text: "Remember when Kimi went straight to his yacht after retiring in Monaco 2006? Legend.", source: "Team Principal" },
  { type: 'trivia', text: "Vettel at Monza 2008. Youngest winner ever at the time. In a Toro Rosso! Rain master.", source: "Journalist" },
  { type: 'strategy', text: "Grab a drink. Tyres are changing.", source: "Physio" }
];

// Red Flag (Long Break) - Rants & Complaints
const RED_FLAG_RANTS: F1Content[] = [
  { type: 'rant', text: "NO! NO! NO! This is manipulation!", source: "Toto Wolff (Abu Dhabi '21)" },
  { type: 'rant', text: "I am stupid. I am stupid.", source: "Charles Leclerc (Baku '19)" },
  { type: 'rant', text: "The engine feels good... much slower than before. Amazing.", source: "Fernando Alonso" },
  { type: 'rant', text: "GP2 Engine! GP2!", source: "Fernando Alonso" },
  { type: 'rant', text: "All the time you have to leave a space!", source: "Fernando Alonso" },
  { type: 'rant', text: "My tyres are gone, Bono.", source: "Lewis Hamilton (Fastest Lap incoming)" },
  { type: 'rant', text: "Stop inventing! Stop inventing.", source: "Carlos Sainz" },
  { type: 'rant', text: "He just turned in on me! Crikey.", source: "George Russell" },
  { type: 'rant', text: "FOR WHAT?!", source: "Kimi Räikkönen" },
  { type: 'rant', text: "Mate, are you sleeping? Wake up!", source: "Max Verstappen" }
];

const IDLE_MESSAGES: F1Content[] = [
  { type: 'fact', text: "F1 cars generate enough downforce to drive upside down at high speeds.", source: "Aerodynamics Dept" },
  { type: 'strategy', text: "Radio check. Loud and clear.", source: "Race Engineer" },
  { type: 'fact', text: "An F1 driver burns about 1,200 calories during a Grand Prix.", source: "Medical Car" },
  { type: 'strategy', text: "Track temperature is dropping.", source: "Meteorology" },
  { type: 'fact', text: "Pit stops used to take 10 seconds. Now they take 2.", source: "Pit Crew" },
  { type: 'strategy', text: "Waiting for green light.", source: "Race Control" }
];

export const fetchPitWallMessage = async (context: 'focus_start' | 'break_start' | 'long_break_start' | 'idle'): Promise<F1Content> => {
  // Simulate network delay for the "Radio Check" effect in the UI
  await new Promise(resolve => setTimeout(resolve, 600));

  let pool = IDLE_MESSAGES;
  if (context === 'focus_start') pool = FOCUS_MESSAGES;
  if (context === 'break_start') pool = PIT_STOP_TRIVIA;
  if (context === 'long_break_start') pool = RED_FLAG_RANTS;

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};