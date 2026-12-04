"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";

const storeKey = "destination-c1-c2:unit-12";
const emptySnapshot = () => "{}";
function readSnapshot() {
  try {
    return localStorage.getItem(storeKey) ?? "{}";
  } catch {
    return "{}";
  }
}
function subscribe(onChange: () => void) {
  window.addEventListener("destination-c1-c2:answers", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("destination-c1-c2:answers", onChange);
    window.removeEventListener("storage", onChange);
  };
}

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  blanks?: number;
  bankBefore?: string[];
  pairBank?: string[];
  tick?: boolean;
  tickRemove?: boolean;
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "circle" | "tick" | "tick-replace" | "fill-tick" | "pair";
  items: Item[];
  bank?: string[];
};

const exercises: ExerciseData[] = [
  {
    letter: "A",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "attribute",
      "determine",
      "fluctuate",
      "foresee",
      "gamble",
      "meander",
      "mutate",
      "pick",
      "startle",
      "wobble",
    ],
    items: [
      {
        prompt: "The woman claimed to be able to ___ the future, but I knew she was only guessing.",
        answers: ["foresee"],
      },
      {
        prompt: "In a moment of madness, I decided to ___ everything on the turn of one card.",
        answers: ["gamble"],
      },
      {
        prompt: "It seems that one of the genes has ___, causing the frog to be blue.",
        answers: ["mutated"],
      },
      {
        prompt: "Following the investigation, the accident was ___ to chance.",
        answers: ["attributed"],
      },
      {
        prompt: "When the glass fell off the table on its own, it really ___ me.",
        answers: ["startled"],
      },
      {
        prompt:
          "A casino's profits might ___ from month to month, but you can be sure they will always make money.",
        answers: ["fluctuate"],
      },
      {
        prompt: "Police have yet to ___ what caused the building to collapse.",
        answers: ["determine"],
      },
      {
        prompt: "The first I knew of the earthquake was when the furniture started to ___.",
        answers: ["wobble"],
      },
      {
        prompt: "Is there a winning roulette system that can help you ___ the right number?",
        answers: ["pick"],
      },
      {
        prompt: "As the river gets closer to the sea, it begins to ___ across the flat lowlands.",
        answers: ["meander"],
      },
    ],
  },
  {
    letter: "B",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "What's the ___ number of accidents which happen in the home each year?",
        answers: ["A"],
        choices: ["A approximate", "B random", "C close", "D inexact"],
      },
      {
        prompt: "I always take my lucky ___ with me into an exam.",
        answers: ["C"],
        choices: ["A sign", "B item", "C charm", "D spell"],
      },
      {
        prompt: "Did you plan to meet up with Emma in London, or was it just a ___?",
        answers: ["C"],
        choices: ["A freak", "B fate", "C coincidence", "D luck"],
      },
      {
        prompt: "Johnnie broke the vase, but I'm sure it wasn't ___.",
        answers: ["D"],
        choices: ["A purposeful", "B instrumental", "C desirable", "D deliberate"],
      },
      {
        prompt: "We can only ___ as to the causes of the disaster.",
        answers: ["B"],
        choices: ["A think", "B speculate", "C consider", "D ponder"],
      },
      {
        prompt: "The ___ of one winning the lottery is hardly worth even considering.",
        answers: ["D"],
        choices: ["A hazard", "B luck", "C fortune", "D likelihood"],
      },
      {
        prompt: "I didn't know my guess was going to be right – it was just ___.",
        answers: ["A"],
        choices: ["A pot luck", "B odds", "C draw", "D gamble"],
      },
      {
        prompt: "Do you believe in that old ___ about not walking under a ladder?",
        answers: ["D"],
        choices: ["A curse", "B misfortune", "C uncertainty", "D superstition"],
      },
    ],
  },
  {
    letter: "C",
    type: "pair",
    instruction: "Complete using the correct form of the words in the boxes.",
    items: [
      {
        prompt:
          "Have you ever done something completely ___, like suddenly deciding to quit your job?",
        answers: ["spontaneous"],
        pairBank: ["haphazard", "spontaneous"],
      },
      {
        prompt:
          "This government doesn't seem to have a plan and is just reacting to events in a ___ manner.",
        answers: ["haphazard"],
        pairBank: ["haphazard", "spontaneous"],
      },
      {
        prompt:
          "Having an accident in the first race was a real ___ to Johnson's ambitions of becoming world champion.",
        answers: ["blow"],
        pairBank: ["blow", "mishaps"],
      },
      {
        prompt: "We should get there by midnight, as long as there are no ___ along the way.",
        answers: ["mishaps"],
        pairBank: ["blow", "mishaps"],
      },
      {
        prompt: "Nobody could have foreseen what would happen – it was just a ___ accident.",
        answers: ["freak"],
        pairBank: ["freak", "inadvertent"],
      },
      {
        prompt: "The politician's ___ comments to the press started a national scandal.",
        answers: ["inadvertent"],
        pairBank: ["freak", "inadvertent"],
      },
      {
        prompt: "It seems to me that you can prove just about anything with ___.",
        answers: ["statistics"],
        pairBank: ["odds", "statistics"],
      },
      {
        prompt: "The ___ are 7-1 against Argentina getting to the final of the competition.",
        answers: ["odds"],
        pairBank: ["odds", "statistics"],
      },
      {
        prompt: "Seven people have got ill on the voyage so far; I think the cruise is ___.",
        answers: ["jinxed"],
        pairBank: ["jinxed", "superstitious"],
      },
      {
        prompt:
          "Aren't ___ people just looking for a way to control things that are really out of their control?",
        answers: ["superstitious"],
        pairBank: ["jinxed", "superstitious"],
      },
      {
        prompt:
          "Andy's been lucky enough to be ___ to the Sydney office and he's leaving next week.",
        answers: ["assigned"],
        pairBank: ["ascribed", "assigned"],
      },
      {
        prompt: "Wilson ___ his defeat to bad luck.",
        answers: ["ascribed"],
        pairBank: ["ascribed", "assigned"],
      },
      {
        prompt: "Apparently, the car was hit by a ___ bullet during the riot.",
        answers: ["stray"],
        pairBank: ["random", "stray"],
      },
      {
        prompt: "Just think of a ___ number and then write it on here.",
        answers: ["random"],
        pairBank: ["random", "stray"],
      },
      {
        prompt: "It looks like the fire was ___ by a discarded cigarette.",
        answers: ["caused"],
        pairBank: ["caused", "transpired"],
      },
      {
        prompt: "We may never know what ___ that fateful night.",
        answers: ["transpired"],
        pairBank: ["caused", "transpired"],
      },
    ],
  },
  {
    letter: "D",
    type: "tick-replace",
    instruction:
      "If the word or phrase in bold is correct, put a tick. If it is incorrect, replace it with a word or phrase in bold from another sentence.",
    items: [
      {
        prompt:
          "The earthquake was a real **resource** and destroyed most of the buildings in the city.",
        answers: ["catastrophe"],
      },
      {
        prompt: "They are going to **harvest** the local people because the volcano might erupt.",
        answers: ["evacuate"],
      },
      {
        prompt: "We need to find alternatives to **catastrophe** before we destroy our planet.",
        answers: ["fossil fuels"],
      },
      {
        prompt: "There's so much **fossil fuels** in England during the summer.",
        answers: ["greenery"],
      },
      {
        prompt: "The panda is threatened by the destruction of its **greenery**.",
        answers: ["habitat"],
      },
      {
        prompt:
          "They were planning to **evacuate** the grapes the next day and nobody could have predicted the storm.",
        answers: ["harvest"],
      },
      {
        prompt: "Some animals seem to know by **species** when bad weather is on the way.",
        answers: ["instinct"],
      },
      {
        prompt:
          "The oil fields are a vast natural **habitat** that belongs to all the people, not just a few businessmen.",
        answers: ["resource"],
      },
      {
        prompt: "The sparrow is becoming increasingly **scarce** in this area.",
        answers: ["✓", "✔", "tick"],
      },
      {
        prompt: "Scientists claim to have identified a new **instinct** of monkey.",
        answers: ["species"],
      },
    ],
  },
  {
    letter: "E",
    type: "circle",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt: "It seems that agriculture / crop first developed in the Middle East.",
        answers: ["agriculture"],
        choices: ["agriculture", "crop"],
      },
      {
        prompt: "Coffee is a very important agriculture / crop in Brazil.",
        answers: ["crop"],
        choices: ["agriculture", "crop"],
      },
      {
        prompt: "The drought / famine was caused by war in the region.",
        answers: ["famine"],
        choices: ["drought", "famine"],
      },
      {
        prompt:
          "If the drought / famine continues, the government is planning to introduce a ban on washing cars.",
        answers: ["drought"],
        choices: ["drought", "famine"],
      },
      {
        prompt:
          "You have to stop and get out of your car to really appreciate / exploit the natural beauty of the area.",
        answers: ["appreciate"],
        choices: ["appreciate", "exploit"],
      },
      {
        prompt:
          "Why do you think that we don't have the right to appreciate / exploit nature to make money?",
        answers: ["exploit"],
        choices: ["appreciate", "exploit"],
      },
      {
        prompt:
          "Some scientists still dispute that global warming / natural disaster is caused by human activity.",
        answers: ["global warming"],
        choices: ["global warming", "natural disaster"],
      },
      {
        prompt:
          "Over half a million people were forced to leave their homes as a result of the recent global warming / natural disaster.",
        answers: ["natural disaster"],
        choices: ["global warming", "natural disaster"],
      },
      {
        prompt:
          "It's been raining for days and there's a real danger of floods / hurricanes if it doesn't stop soon.",
        answers: ["floods"],
        choices: ["floods", "hurricanes"],
      },
      {
        prompt:
          "This area is frequently hit by floods / hurricanes that start at sea and then move inland.",
        answers: ["hurricanes"],
        choices: ["floods", "hurricanes"],
      },
    ],
  },
  {
    letter: "F",
    instruction: "Write one word in each gap.",
    title: "Global warming",
    passage:
      "There has been a steady rise in the average temperature around the planet over the last hundred years or so, and the majority of scientists put it (1) ___ to human activity. The solution, they claim, is to cut back (2) ___ our consumption of fossil fuels, which produce the carbon dioxide that drives global warming. However, some scientists argue that the historical evidence shows that over time the Earth heats (3) ___ and cools (4) ___ naturally. According to them, we should just continue to get (5) ___ the fossil fuels that are available and find alternatives when they run out. Whatever the cause of global warming, the increase in temperature is undeniable. It is predicted that over the next few decades many species will die (6) ___ as once fertile areas turn to desert. Seas will rise in some areas and rivers will dry (7) ___ in other areas, killing (8) ___ animal and plant life that rely on them. It looks like this debate will only get more intense.",
    items: [
      { prompt: "1", answers: ["down"] },
      { prompt: "2", answers: ["on"] },
      { prompt: "3", answers: ["up"] },
      { prompt: "4", answers: ["down"] },
      { prompt: "5", answers: ["through"] },
      { prompt: "6", answers: ["out"] },
      { prompt: "7", answers: ["up"] },
      { prompt: "8", answers: ["off"] },
    ],
  },
  {
    letter: "G",
    instruction: "Complete using the correct form of the phrasal verbs in the box.",
    bank: [
      "chance upon",
      "come across",
      "dig up",
      "slip up",
      "spring up",
      "store up",
      "throw out",
      "throw up",
    ],
    items: [
      {
        prompt: "We were walking through the woods when we ___ a trap set by hunters.",
        answers: ["chanced upon", "came across"],
      },
      {
        prompt: "It's a huge risk, and we can't afford to ___ or everything will go wrong.",
        answers: ["slip up"],
      },
      {
        prompt: "Don't just ___ those plastic bottles – we can recycle them.",
        answers: ["throw out"],
      },
      {
        prompt:
          "Isn't it amazing how squirrels ___ nuts to make sure they have enough to eat in the winter?",
        answers: ["store up"],
      },
      {
        prompt: "The new law has ___ a number of problems for farmers that weren't expected.",
        answers: ["thrown up"],
      },
      {
        prompt:
          "As I was flicking through the magazine, I ___ an article about the local nature reserve.",
        answers: ["chanced upon", "came across"],
      },
      {
        prompt:
          "According to the evidence that has been ___, people have been farming this area for over a 1,000 years.",
        answers: ["dug up"],
      },
      {
        prompt:
          "Organisations concerned about the environment seem to have ___ everywhere these days.",
        answers: ["sprung up"],
      },
    ],
  },
  {
    letter: "H",
    type: "fill-tick",
    instruction:
      "The phrasal verb *kill off* means something like 'remove'. Put the following phrasal verbs into the sentences in the correct form and tick the sentences where the phrasal verb means something like 'remove'.",
    bank: [
      "chop off",
      "cross off",
      "drop off",
      "go off",
      "peel off",
      "set off",
      "shave off",
      "wipe off",
    ],
    items: [
      {
        prompt: "After what Maria said, I think we should ___ her ___ the guest list.",
        answers: ["cross", "off"],
        blanks: 2,
        tickRemove: true,
      },
      {
        prompt: "Calvin ___ the chocolate ___ his mouth with the back of his hand.",
        answers: ["wiped", "off"],
        blanks: 2,
        tickRemove: true,
      },
      {
        prompt: "Do you think Dad will ever ___ his beard ___?",
        answers: ["shave", "off"],
        blanks: 2,
        tickRemove: true,
      },
      {
        prompt: "There's a funny smell, like something's ___ in the fridge.",
        answers: ["gone off"],
        tickRemove: false,
      },
      {
        prompt: "Aren't you going to ___ the head ___ the fish before you serve it?",
        answers: ["chop", "off"],
        blanks: 2,
        tickRemove: true,
      },
      {
        prompt: "I'm so tired after work that I often just ___ in front of the TV.",
        answers: ["drop off"],
        tickRemove: false,
      },
      {
        prompt: "We're going to ___ early in the morning, so try to get some sleep.",
        answers: ["set off"],
        tickRemove: false,
      },
      {
        prompt: "You need to ___ the paper ___ the top of the ice cream before you eat it.",
        answers: ["peel", "off"],
        blanks: 2,
        tickRemove: true,
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one preposition in each gap.",
    items: [
      {
        prompt: "It's a million to one against you being struck ___ lightning.",
        answers: ["by"],
      },
      {
        prompt: "We got caught ___ the rain so we were completely soaked when we got home.",
        answers: ["in"],
      },
      {
        prompt: "Many people only manage to give up gambling ___ dint of a lot of hard work.",
        answers: ["by"],
      },
      {
        prompt: "A sudden gust ___ wind blew the letter out of my hand.",
        answers: ["of"],
      },
      {
        prompt: "I can't believe you bet your car ___ the toss of a coin!",
        answers: ["on"],
      },
      {
        prompt: "I'd love to be a cat and spend all day lying ___ the sun.",
        answers: ["in"],
      },
      {
        prompt: "I believe we're ___ luck this time and we won't have lost our money.",
        answers: ["in"],
      },
      {
        prompt: "You're either lucky ___ nature or you have to work hard all your life.",
        answers: ["by"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "Earthquake prediction",
    passage:
      "If you were to hazard a (1) ___ at when and where the next major earthquake will strike, there's (2) ___ chance that you'd be almost as accurate as the experts. The science of earthquake prediction is still in its infancy, which is uncomfortable, considering the threat posed (3) ___ human civilisation. Even with vast resources at (4) ___ disposal, often the best that scientists can do is say that (5) ___ odds are that an earthquake will strike where one occurred before. One reason the chances (6) ___ making an accurate prediction are so low is the nature (7) ___ the forces involved. It seems to be impossible to tell the difference between a small earthquake and a warning tremor. Scientists need to decide whether to put lives at (8) ___ by not issuing a warning, or constantly issue warnings about the threat (9) ___ an earthquake that may be ignored. In the end, the odds seem to be (10) ___ us solving this difficult problem any time soon.",
    items: [
      { prompt: "1", answers: ["guess"] },
      { prompt: "2", answers: ["every", "a"] },
      { prompt: "3", answers: ["to"] },
      { prompt: "4", answers: ["their"] },
      { prompt: "5", answers: ["the"] },
      { prompt: "6", answers: ["of"] },
      { prompt: "7", answers: ["of"] },
      { prompt: "8", answers: ["risk"] },
      { prompt: "9", answers: ["of"] },
      { prompt: "10", answers: ["against"] },
    ],
  },
  {
    letter: "K",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "I think Jay plays poker, but I couldn't ___ for certain.",
        answers: ["say"],
      },
      {
        prompt:
          "If one species survives at the expense of another, then I think that's just ___ selection.",
        answers: ["natural"],
      },
      {
        prompt: "I'll just call Jimmy to ___ certain he can look after the dogs.",
        answers: ["make"],
      },
      {
        prompt: "The Minister gave the ___ light for the bypass to go ahead.",
        answers: ["green"],
      },
      {
        prompt: "You were a bit hard on him for crashing your car – give him a ___ chance!",
        answers: ["second"],
      },
      {
        prompt:
          "People are ___ their luck a bit too far when they live on the slopes of a volcano.",
        answers: ["pushing"],
      },
      {
        prompt: "Global warming will ___ a great threat to mankind in years to come.",
        answers: ["pose", "present"],
      },
      {
        prompt: "Just at the moment we had to go out, it started to ___ with rain.",
        answers: ["pour"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "Have you ever ___ yourself wondering what it would be like to be someone else?\nI'm surprised you ___ the test so difficult after all that revision.\nAfter wandering in the forest for an hour, Gale finally ___ her way out.",
        answers: ["found"],
      },
      {
        prompt:
          "The problem of conservation is essentially economic in ___.\nIt's only human ___ to want to acquire more wealth.\nI'm quite a calm person by ___, but things like this make me really angry.",
        answers: ["nature"],
      },
      {
        prompt:
          "Let's go through things again; I don't want to leave anything to ___.\nExcuse me, but are you Mr Whitehouse, by any ___?\nI mean it – this is your last ___ and next time you make a mistake, you're out.",
        answers: ["chance"],
      },
      {
        prompt:
          "I haven't been at work all week because I've been a bit under the ___.\nAccording to the ___ forecast, we're in for thunderstorms.\nWe've had some really awful ___ lately, haven't we?",
        answers: ["weather"],
      },
      {
        prompt:
          "I was wondering how to get home when, as ___ would have it, Ben drove past in his car.\nThe assistant said that I was in ___ and that they only had one pair left but they were my size.\nYou've won by betting on red the last three times, but don't push your ___!",
        answers: ["luck"],
      },
      {
        prompt:
          "It so ___ that I've already decided to do that, anyway.\nAs it ___, we can cancel the demonstration because the council have changed their mind.\nWhen a freak storm ___, we are not always given any warning of it.",
        answers: ["happens"],
      },
      {
        prompt:
          "I have to admit to feeling a ___ amount of fear as I stepped into the lions' cage.\nThe press are ___ to find out about this, and then it'll be all over the papers.\nA ___ Mr Pratt rang this afternoon about your donation to the WWF.",
        answers: ["certain"],
      },
      {
        prompt:
          "I ___ you must be right about the weather – it feels hot!\nDon't ask me to ___ at her age as I'd be miles out.\nYou'd never ___ they were married from the way they act in public, would you?",
        answers: ["guess"],
      },
    ],
  },
  {
    letter: "M",
    instruction: "Complete each dialogue using the appropriate form of an idiom in the box.",
    bank: [
      "act of God",
      "come rain or shine",
      "down on your luck",
      "draw the short straw",
      "have green fingers",
      "let nature take its course",
      "no rhyme or reason",
      "out of the blue",
      "the luck of the draw",
      "touch wood",
    ],
    items: [
      {
        prompt:
          "'I feel sorry for Mrs Shepherd.'\n'Yes, she does seem to have been rather ___ lately, doesn't she?'",
        answers: ["down on her luck"],
      },
      {
        prompt:
          "'I'm sure Carol will get over the divorce eventually.'\n'Yes, I think we should just ___ and see what happens.'",
        answers: ["let nature take its course"],
      },
      {
        prompt:
          "'I couldn't believe it when I saw him.'\n'It must have been a real shock when he turned up ___ after all these years.'",
        answers: ["out of the blue"],
      },
      {
        prompt:
          "'Does Dave still go to the football every week?'\n'Oh, yes. You know him. He's there ___.'",
        answers: ["come rain or shine"],
      },
      {
        prompt:
          "'How come the company chose you to go to New York?'\n'I don't know. It was just ___, I guess.'",
        answers: ["the luck of the draw"],
      },
      {
        prompt:
          "'Why wasn't there any warning before the floods?'\n'Well, it's not easy to predict that kind of ___, is it?'",
        answers: ["act of God"],
      },
      {
        prompt:
          "'I don't understand Harry's decision.'\n'Me neither. There seems to be ___ to it.'",
        answers: ["no rhyme or reason"],
      },
      {
        prompt:
          "'Who's babysitting tomorrow night?'\n'Well, I ___, so I'm staying in while the others go out.'",
        answers: ["drew the short straw"],
      },
      {
        prompt:
          "'I'm so looking forward to the wedding this weekend.'\n'The weather should be good, ___.'",
        answers: ["touch wood"],
      },
      {
        prompt: "'I love your garden!'\n'Thanks. Yes, I suppose I've always ___.'",
        answers: ["had green fingers"],
      },
    ],
  },
  {
    letter: "N",
    instruction: "Use the word given in capitals to form a word that fits in the space.",
    title: "WWF",
    passage:
      "The World Wide Fund for Nature (WWF) has been involved in (1 CONSERVE) ___ since its foundation in 1961. Its (2 INTEND) ___ has always been to protect (3 WILD) ___ against the effects of human activity. Working very closely with both expert (4 ECOLOGY) ___ and ordinary local people, the organisation aims to help those animals (5 THREAT) ___ by the destruction of habitats. Economic growth and tourism force some species to the brink of (6 EXTINCT) ___. (7 FORTUNE) ___, the WWF work hard to ensure that animals such as the giant panda will (8 PROBABLE) ___ survive for a few more years yet. Refusing to accept that the problems are (9 MOUNT) ___, the WWF works tirelessly on a (10 SEEM) ___ never-ending list of projects, all of which help to protect the diversity of life on Earth.",
    items: [
      { prompt: "1", answers: ["conservation"] },
      { prompt: "2", answers: ["intention"] },
      { prompt: "3", answers: ["wildlife"] },
      { prompt: "4", answers: ["ecologists"] },
      { prompt: "5", answers: ["threatened"] },
      { prompt: "6", answers: ["extinction"] },
      { prompt: "7", answers: ["Fortunately"] },
      { prompt: "8", answers: ["probably"] },
      { prompt: "9", answers: ["insurmountable"] },
      { prompt: "10", answers: ["seemingly"] },
    ],
  },
  {
    letter: "O",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt: "The chances against this kind of unusual ___ are very high. (**OCCUR**)",
        answers: ["occurrence"],
      },
      {
        prompt:
          "I'm not convinced that there's a ___ link between pollution and global warming. (**CAUSE**)",
        answers: ["causal"],
      },
      {
        prompt:
          "The ___ of the cliffs by the sea has completely changed the landscape. (**ERODE**)",
        answers: ["erosion"],
      },
      {
        prompt: "Female animals have an ___ need to protect their young. (**INSTINCT**)",
        answers: ["instinctive"],
      },
      {
        prompt:
          "The police are investigating the ___ disappearance from the zoo of a number of animals. (**MYSTERY**)",
        answers: ["mysterious"],
      },
      {
        prompt:
          "We knew that getting between the whale and the ship was ___, but it was the only way to stop them hunting. (**RISK**)",
        answers: ["risky"],
      },
      {
        prompt: "What's your ___ of the situation? (**ASSESS**)",
        answers: ["assessment"],
      },
      {
        prompt: "We have to wait for ___ conditions to launch the boat. (**FAVOUR**)",
        answers: ["favourable", "favorable"],
      },
      {
        prompt: "The expedition travelled miles in search of the ___ mountain gorilla. (**ELUDE**)",
        answers: ["elusive"],
      },
      {
        prompt:
          "Following the ___ of the volcano, hundreds of villages were destroyed. (**ERUPT**)",
        answers: ["eruption"],
      },
    ],
  },
  {
    letter: "P",
    type: "tick",
    instruction:
      "The suffix *-y*, as in *risky*, can be added to some nouns and verbs to form adjectives. Tick the words which can have *-y* added to them to make adjectives. You may need to double a final letter or remove a final *-e*.",
    bank: [
      "brain",
      "bump",
      "curl",
      "flavour",
      "guilt",
      "hair",
      "haste",
      "juice",
      "luck",
      "lump",
      "meat",
      "milk",
      "scare",
      "shine",
      "sport",
      "spot",
      "taste",
      "waste",
      "water",
      "wealth",
    ],
    items: [
      { prompt: "brain", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "bump", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "curl", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "flavour", answers: [""], tick: false },
      { prompt: "guilt", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "hair", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "haste", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "juice", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "luck", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "lump", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "meat", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "milk", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "scare", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "shine", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "sport", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "spot", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "taste", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "waste", answers: [""], tick: false },
      { prompt: "water", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "wealth", answers: ["✓", "✔", "tick", "yes"], tick: true },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Chance",
  D: "Topic vocabulary: Nature",
  F: "Phrasal verbs",
  I: "Phrases, patterns and collocations",
  M: "Idioms",
  N: "Word formation",
};

const normalise = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "");

function answersMatch(expected: string, actual: string) {
  if (expected.includes("|")) {
    return expected.split("|").some((option) => normalise(option) === normalise(actual));
  }
  return normalise(expected) === normalise(actual);
}

function isTickValue(value: string) {
  return ["✓", "✔", "tick", "yes"].includes(normalise(value));
}

function isCorrect(item: Item, value: string) {
  if (item.tick !== undefined) {
    const ticked = isTickValue(value);
    return item.tick ? ticked : !ticked;
  }
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every((answer, index) => answersMatch(answer, values[index] ?? ""));
  }
  if (item.answers.includes("✓")) {
    return item.answers.some((answer) => normalise(answer) === normalise(value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit12Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, emptySnapshot);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {
    /* empty */
  }
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  function save(id: string, value: string) {
    const next = { ...saved, [id]: value };
    setChecked((current) => ({ ...current, [id.split("-")[0]]: false }));
    try {
      localStorage.setItem(storeKey, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    window.dispatchEvent(new Event("destination-c1-c2:answers"));
  }

  const reset = useCallback(() => {
    if (!confirm("Reset Unit 12 answers?")) return;
    localStorage.removeItem(storeKey);
    setChecked({});
    setRevealed({});
    window.dispatchEvent(new Event("destination-c1-c2:answers"));
  }, []);

  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);

  return (
    <article id="c1-u12-practice" className="c1-u2-practice c1-u3-practice">
      {exercises.map((exercise) => (
        <div className="c1-u2-category-group" key={exercise.letter}>
          {categoryHeadings[exercise.letter] && (
            <h3 className="c1-u2-category">{categoryHeadings[exercise.letter]}</h3>
          )}
          <section className="d1-workbook-exercise">
            <h2>
              <span className="d1-exercise-letter">{exercise.letter}</span>{" "}
              {formatPrompt(exercise.instruction)}
            </h2>
            {exercise.bank && (
              <ul className="c1-u2-bank">
                {exercise.bank.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>
            )}
            {exercise.title && <h3 className="c1-u2-category">{exercise.title}</h3>}
            {exercise.letter === "F" || exercise.letter === "J" || exercise.letter === "N" ? (
              <PassageGaps
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : exercise.type === "pair" ? (
              <PairBankExercise
                letter={exercise.letter}
                items={exercise.items}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
                isCorrect={isCorrect}
                formatPrompt={formatPrompt}
                normalise={normalise}
              />
            ) : (
              <ol className="d1-workbook-list">
                {exercise.items.map((item, index) => {
                  const id = `${exercise.letter}-${index}`;
                  const value = saved[id] ?? "";
                  const isChecked = Boolean(checked[exercise.letter]);
                  const tickId = `${id}-tick`;
                  const tickValue = saved[tickId] ?? "";
                  const tickExpected = item.tickRemove ? "yes" : "no";
                  const tickActual = tickValue === "yes" ? "yes" : "no";
                  const fillCorrect = isCorrect(item, value);
                  const tickCorrect =
                    exercise.type === "fill-tick" ? tickActual === tickExpected : true;
                  const correct =
                    exercise.type === "fill-tick" ? fillCorrect && tickCorrect : fillCorrect;
                  const hasResponse =
                    exercise.type === "fill-tick"
                      ? Boolean(value) || tickValue === "yes"
                      : exercise.type === "tick"
                        ? isTickValue(value) || value === "no"
                        : Boolean(value);

                  return (
                    <li key={id} className="c1-u2-item">
                      {item.bankBefore && (
                        <ul className="c1-u2-bank">
                          {item.bankBefore.map((word) => (
                            <li key={word}>{word}</li>
                          ))}
                        </ul>
                      )}
                      {exercise.type === "choice" && item.choices ? (
                        <McqItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
                        />
                      ) : exercise.type === "circle" && item.choices ? (
                        <CircleItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                        />
                      ) : exercise.type === "tick-replace" ? (
                        <TickReplaceItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                        />
                      ) : exercise.type === "fill-tick" ? (
                        <FillTickItem
                          id={id}
                          item={item}
                          index={index}
                          value={value}
                          tickValue={tickValue}
                          save={save}
                          isChecked={isChecked}
                          fillCorrect={fillCorrect}
                          correct={correct}
                          hasResponse={hasResponse}
                          revealed={Boolean(revealed[exercise.letter])}
                        />
                      ) : exercise.type === "tick" ? (
                        <TickItem
                          id={id}
                          item={item}
                          index={index}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                        />
                      ) : (
                        <>
                          <Field
                            id={id}
                            item={item}
                            value={value}
                            save={save}
                            checked={isChecked}
                            revealed={Boolean(revealed[exercise.letter])}
                            index={index}
                            letter={exercise.letter}
                          />
                          {isChecked && (
                            <AnswerFeedback
                              result={
                                correct
                                  ? "correct"
                                  : hasResponse || value
                                    ? "incorrect"
                                    : "unanswered"
                              }
                            />
                          )}
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
            <div className="d1-workbook-actions">
              <button
                type="button"
                className="d1-btn d1-workbook-action"
                aria-label={`${checked[exercise.letter] ? "Hide feedback" : "Check answers"} for exercise ${exercise.letter}`}
                data-active={Boolean(checked[exercise.letter])}
                onClick={() =>
                  setChecked((current) => ({
                    ...current,
                    [exercise.letter]: !current[exercise.letter],
                  }))
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8 12 2.5 2.5L16 9" />
                </svg>
                <span>{checked[exercise.letter] ? "Hide feedback" : "Check answers"}</span>
              </button>
              <button
                type="button"
                className="d1-btn d1-workbook-action"
                aria-label={`${revealed[exercise.letter] ? "Hide answers" : "Show answers"} for exercise ${exercise.letter}`}
                data-active={Boolean(revealed[exercise.letter])}
                onClick={() =>
                  setRevealed((current) => ({
                    ...current,
                    [exercise.letter]: !current[exercise.letter],
                  }))
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M2 12c2.2-3.5 5.6-6 10-6s7.8 2.5 10 6c-2.2 3.5-5.6 6-10 6s-7.8-2.5-10-6Z" />
                  <circle cx="12" cy="12" r="2.5" />
                  {revealed[exercise.letter] && <path d="M3 3 21 21" />}
                </svg>
                <span>{revealed[exercise.letter] ? "Hide answers" : "Show answers"}</span>
              </button>
            </div>
          </section>
        </div>
      ))}
    </article>
  );
}

function PassageGaps({
  exercise,
  saved,
  save,
  checked,
  revealed,
}: {
  exercise: ExerciseData;
  saved: Record<string, string>;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
}) {
  const letter = exercise.letter;
  const splitter = letter === "N" ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match =
          letter === "N" ? part.match(/^\((\d+) ([A-Z]+)\) ___$/) : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = letter === "N" ? match[2] : undefined;
        return (
          <span className="c1-u2-passage-gap" key={index}>
            {cue && <span className="c1-part-of-speech">({cue}) </span>}
            <input
              className="d1-workbook-field"
              aria-label={`Exercise ${letter}, item ${itemIndex + 1}`}
              value={value}
              onChange={(event) => save(id, event.target.value)}
              data-result={
                checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
              }
            />
            {revealed && <span className="d1-workbook-solution">{item.answers.join(" / ")}</span>}
          </span>
        );
      })}
    </div>
  );
}

function McqItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  const parts = item.prompt.split("___");
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt">
        {parts.map((part, partIndex) => (
          <span key={partIndex}>
            {formatPrompt(part)}
            {partIndex < parts.length - 1 && (
              <select
                aria-label={`Exercise ${letter}, item ${index + 1}`}
                value={value}
                onChange={(event) => save(id, event.target.value)}
                data-result={
                  isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
                }
              >
                <option value="">choose</option>
                {item.choices?.map((choice) => {
                  const [optionLetter, ...words] = choice.split(" ");
                  return (
                    <option key={optionLetter} value={optionLetter}>
                      {optionLetter} {words.join(" ")}
                    </option>
                  );
                })}
              </select>
            )}
          </span>
        ))}
      </span>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
    </div>
  );
}

function CircleItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
}) {
  const options = item.choices ?? [];
  const choicePair = new RegExp(
    `${options[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\/\\s*${options[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
    "i",
  );
  const [before, after = ""] = item.prompt.split(choicePair);
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt c1-inline-choice">
        {formatPrompt(before)}
        <span className="c1-inline-options" role="radiogroup" aria-label={`Answer for ${id}`}>
          {options.map((option, optionIndex) => {
            const selected = normalise(value) === normalise(option);
            return (
              <span className="c1-u2-option" key={option}>
                {optionIndex > 0 && <span aria-hidden="true"> / </span>}
                <label className="d1-word-choice">
                  <input
                    type="radio"
                    name={id}
                    value={option}
                    checked={selected}
                    onChange={() => save(id, option)}
                  />
                  <span
                    data-result={
                      isChecked && selected ? (correct ? "correct" : "incorrect") : undefined
                    }
                  >
                    {option}
                  </span>
                </label>
              </span>
            );
          })}
        </span>
        {formatPrompt(after)}
      </span>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
    </div>
  );
}

function TickReplaceItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
}) {
  const isTick = isTickValue(value);
  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">{formatPrompt(item.prompt)}</span>
      <input
        className="d1-workbook-field"
        aria-label={`Answer for ${id}`}
        value={value}
        onChange={(event) => save(id, event.target.value)}
        data-result={
          isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
        }
      />
      <button
        type="button"
        className="c1-u3-tick-button"
        aria-label={`Enter a tick for ${id}`}
        aria-pressed={isTick}
        onClick={() => save(id, isTick ? "" : "✓")}
      >
        ✓
      </button>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && (
        <span className="d1-workbook-solution">
          Answer: {item.answers[0] === "✓" ? "✓" : item.answers[0]}
        </span>
      )}
    </div>
  );
}

function FillTickItem({
  id,
  item,
  index,
  value,
  tickValue,
  save,
  isChecked,
  fillCorrect,
  correct,
  hasResponse,
  revealed,
}: {
  id: string;
  item: Item;
  index: number;
  value: string;
  tickValue: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  fillCorrect: boolean;
  correct: boolean;
  hasResponse: boolean;
  revealed: boolean;
}) {
  const tickId = `${id}-tick`;
  const fields = value.split("|");
  const multi = Boolean(item.blanks && item.blanks > 1);
  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">
        {item.prompt.split("___").map((part, partIndex, parts) => (
          <span key={partIndex}>
            {formatPrompt(part)}
            {partIndex < parts.length - 1 && (
              <input
                className="d1-workbook-field"
                aria-label={`Exercise H, item ${index + 1}${multi ? `, gap ${partIndex + 1}` : ""}`}
                value={multi ? (fields[partIndex] ?? "") : value}
                onChange={(event) => {
                  if (!multi) {
                    save(id, event.target.value);
                    return;
                  }
                  const next = value.split("|");
                  while (next.length < item.blanks!) next.push("");
                  next[partIndex] = event.target.value;
                  save(id, next.join("|"));
                }}
                data-result={
                  isChecked
                    ? multi
                      ? answersMatch(item.answers[partIndex] ?? "", fields[partIndex] ?? "")
                        ? "correct"
                        : fields[partIndex]
                          ? "incorrect"
                          : "unanswered"
                      : fillCorrect
                        ? "correct"
                        : value
                          ? "incorrect"
                          : "unanswered"
                    : undefined
                }
              />
            )}
          </span>
        ))}
      </span>
      <label className="c1-u2-select-line">
        <input
          type="checkbox"
          checked={tickValue === "yes"}
          onChange={(event) => save(tickId, event.target.checked ? "yes" : "")}
          aria-label={`Tick if remove meaning for exercise H, item ${index + 1}`}
        />
        <span>means ‘remove’</span>
      </label>
      {isChecked && (
        <AnswerFeedback result={!hasResponse ? "unanswered" : correct ? "correct" : "incorrect"} />
      )}
      {revealed && (
        <span className="d1-workbook-solution">
          Answer: {multi ? item.answers.join(" … ") : item.answers.join(" / ")}
          {item.tickRemove ? " ✓" : ""}
        </span>
      )}
    </div>
  );
}

function TickItem({
  id,
  item,
  index,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
}: {
  id: string;
  item: Item;
  index: number;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
}) {
  const ticked = isTickValue(value);
  return (
    <div className="c1-u2-fieldrow">
      <label className="c1-u2-select-line">
        <input
          type="checkbox"
          checked={ticked}
          onChange={(event) => save(id, event.target.checked ? "✓" : "")}
          aria-label={`Exercise ${letter}, item ${index + 1}: ${item.prompt}`}
        />
        <span>{item.prompt}</span>
      </label>
      {isChecked && <AnswerFeedback result={correct ? "correct" : "incorrect"} />}
      {revealed && (
        <span className="d1-workbook-solution">Answer: {item.tick ? "✓" : "(no tick)"}</span>
      )}
    </div>
  );
}

function Field({
  id,
  item,
  value,
  save,
  checked,
  revealed,
  index,
  letter,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
  index: number;
  letter: string;
}) {
  const answers = item.answers;

  if (item.blanks && item.blanks > 1) {
    const fields = value.split("|");
    return (
      <div className="c1-u2-fieldrow">
        <span className="c1-u2-prompt">
          {item.prompt.split("___").map((segment, blankIndex, parts) => (
            <span key={blankIndex}>
              {formatPrompt(segment)}
              {blankIndex < parts.length - 1 && (
                <input
                  className="d1-workbook-field"
                  aria-label={`Exercise ${letter}, item ${index + 1}, gap ${blankIndex + 1}`}
                  value={fields[blankIndex] ?? ""}
                  data-result={
                    checked
                      ? answersMatch(answers[blankIndex] ?? "", fields[blankIndex] ?? "")
                        ? "correct"
                        : fields[blankIndex]
                          ? "incorrect"
                          : "unanswered"
                      : undefined
                  }
                  onChange={(event) => {
                    const next = value.split("|");
                    while (next.length < item.blanks!) next.push("");
                    next[blankIndex] = event.target.value;
                    save(id, next.join("|"));
                  }}
                />
              )}
            </span>
          ))}
        </span>
        {revealed && (
          <span className="d1-workbook-solution">
            Answer:{" "}
            {answers
              .map((answer) => (answer.includes("|") ? answer.replace(/\|/g, "/") : answer))
              .join(" / ")}
          </span>
        )}
      </div>
    );
  }

  const parts = item.prompt.split("___");
  const inlineGap = parts.length > 1;
  const lines = item.prompt.split("\n");

  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">
        {inlineGap
          ? parts.map((part, partIndex) => (
              <span key={partIndex}>
                {formatPrompt(part)}
                {partIndex < parts.length - 1 && (
                  <input
                    className="d1-workbook-field"
                    aria-label={`Exercise ${letter}, item ${index + 1}${parts.length > 2 ? `, gap ${partIndex + 1}` : ""}`}
                    value={value}
                    onChange={(event) => save(id, event.target.value)}
                    data-result={
                      checked
                        ? isCorrect(item, value)
                          ? "correct"
                          : value
                            ? "incorrect"
                            : "unanswered"
                        : undefined
                    }
                  />
                )}
              </span>
            ))
          : lines.map((line, lineIndex) => (
              <span key={lineIndex}>
                {lineIndex > 0 && <br />}
                {formatPrompt(line)}
              </span>
            ))}
      </span>
      {!inlineGap && (
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${index + 1}`}
          value={value}
          onChange={(event) => save(id, event.target.value)}
          data-result={
            checked
              ? isCorrect(item, value)
                ? "correct"
                : value
                  ? "incorrect"
                  : "unanswered"
              : undefined
          }
        />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>}
    </div>
  );
}

function formatPrompt(prompt: string) {
  return prompt.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <span key={index}>{part}</span>;
  });
}
