"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";

const storeKey = "destination-c1-c2:unit-18";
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
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "circle" | "tick" | "transform" | "pair";
  items: Item[];
  bank?: string[];
};

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "pair",
    instruction: "Complete using the words in the boxes in the correct form.",
    items: [
      {
        prompt: "It's not very good ___ to eat with your mouth open, Timothy.",
        answers: ["manners"],
        pairBank: ["behaviour", "manners"],
      },
      {
        prompt: "I expect very good ___ from all of you while I'm out of the classroom.",
        answers: ["behaviour"],
        pairBank: ["behaviour", "manners"],
      },
      {
        prompt: "There's no way you can ___ me from seeing my friends!",
        answers: ["prevent"],
        pairBank: ["avoid", "prevent"],
      },
      {
        prompt: "Let's ___ the city centre as there'll be loads of traffic.",
        answers: ["avoid"],
        pairBank: ["avoid", "prevent"],
      },
      {
        prompt: "The girls were ___ excitedly in their room – it was extremely irritating!",
        answers: ["giggling"],
        pairBank: ["chuckling", "giggling"],
      },
      {
        prompt: "He occasionally ___ quietly to himself as he read the letter.",
        answers: ["chuckled"],
        pairBank: ["chuckled", "giggled"],
      },
      {
        prompt: "The boys were ___ after the film so I think they had a good time.",
        answers: ["grinning"],
        pairBank: ["grinning", "smirking"],
      },
      {
        prompt:
          "Stop ___ in such an unpleasant way. Just because you won the game doesn't make you better than me, you know!",
        answers: ["smirking"],
        pairBank: ["grinning", "smirking"],
      },
      {
        prompt: "I ___ something through the window but I've got no idea what it was.",
        answers: ["glimpsed"],
        pairBank: ["glanced", "glimpsed"],
      },
      {
        prompt: "Terry ___ at the clock and realised he was late.",
        answers: ["glanced"],
        pairBank: ["glanced", "glimpsed"],
      },
      {
        prompt: "The window was so dirty we had to ___ through it to see inside.",
        answers: ["peer"],
        pairBank: ["peep", "peer"],
      },
      {
        prompt: "Don't ___! Keep your eyes closed or it'll ruin the surprise.",
        answers: ["peep"],
        pairBank: ["peep", "peer"],
      },
      {
        prompt: "I'm ___. It's boring just sitting here. Let's go out for a walk.",
        answers: ["fed up"],
        pairBank: ["cross", "fed up"],
      },
      {
        prompt: "Mr Jenkins was so ___ when he heard the news he went red with anger.",
        answers: ["cross"],
        pairBank: ["cross", "fed up"],
      },
      {
        prompt: "Reversing round a corner is a difficult ___.",
        answers: ["manoeuvre"],
        pairBank: ["manoeuvre", "tactic"],
      },
      {
        prompt: "I'm going to have to use some underhand ___ to get Adam to agree.",
        answers: ["tactics"],
        pairBank: ["manoeuvres", "tactics"],
      },
    ],
  },
  {
    letter: "B",
    instruction:
      "Each of the words in bold, except one, is in the wrong place. Write the correct words on the lines.",
    title: "A young child's emotions",
    items: [
      {
        prompt:
          "Young children express their emotions much more openly than most adults. In the playground, they often ___ **neglect** and ridicule the 'weaker' children and 'social misfits'.",
        answers: ["mock"],
      },
      {
        prompt: "When they're successful at something, they ___ **grimace** openly.",
        answers: ["gloat"],
      },
      {
        prompt:
          "When they're taking horrible medicine, they ___ **conduct** in a way that adults rarely do.",
        answers: ["grimace"],
      },
      {
        prompt: "When they're ___ **impatient**, you know about it immediately.",
        answers: ["✓", "✔", "tick", "impatient"],
      },
      {
        prompt:
          "The ___ **gloat** a young child can experience during a nightmare often seems far more extreme than the fear adults have.",
        answers: ["terror"],
      },
      {
        prompt:
          "Children's emotions are often very unpredictable too. When something angers them, they ___ **mock** instantly.",
        answers: ["snap"],
      },
      {
        prompt:
          "A young child can go from peaceful ___ **terror** to extreme anger and back again in just a couple of minutes.",
        answers: ["contentment"],
      },
      {
        prompt:
          "If you give a small child a pet, they'll love it for a day or two, but then they might completely ___ **snap** it.",
        answers: ["neglect"],
      },
      {
        prompt:
          "All of this is for many reasons. Firstly, humans have to learn how to ___ **contentment** and control their emotions. And that takes time.",
        answers: ["handle"],
      },
      {
        prompt:
          "Secondly, humans have to learn how to ___ **handle** themselves within a society. That also takes many years. Indeed, many adults still have a lot to learn when it comes to that.",
        answers: ["conduct"],
      },
    ],
  },
  {
    letter: "C",
    type: "pair",
    instruction: "Complete using the words in the boxes in the correct form.",
    items: [
      {
        prompt:
          "I've been ___ over this decision for ages but I've definitely made my mind up now.",
        answers: ["agonising"],
        pairBank: [
          "acknowledge",
          "agonising",
          "comfort",
          "disgusted",
          "moaning",
          "rejoicing",
          "resent",
        ],
      },
      {
        prompt: "The whole country was out on the streets ___ when they won the World Cup.",
        answers: ["rejoicing"],
        pairBank: [
          "acknowledge",
          "agonising",
          "comfort",
          "disgusted",
          "moaning",
          "rejoicing",
          "resent",
        ],
      },
      {
        prompt: "Do you at least ___ that not everyone thinks about things the same way you do?",
        answers: ["acknowledge"],
        pairBank: [
          "acknowledge",
          "agonising",
          "comfort",
          "disgusted",
          "moaning",
          "rejoicing",
          "resent",
        ],
      },
      {
        prompt: "I was in such pain I just lay in bed ___.",
        answers: ["moaning"],
        pairBank: [
          "acknowledge",
          "agonising",
          "comfort",
          "disgusted",
          "moaning",
          "rejoicing",
          "resent",
        ],
      },
      {
        prompt:
          "I'm ___ with the way this company's dealt with this problem. I'm going to complain.",
        answers: ["disgusted"],
        pairBank: [
          "acknowledge",
          "agonising",
          "comfort",
          "disgusted",
          "moaning",
          "rejoicing",
          "resent",
        ],
      },
      {
        prompt: "I do ___ the fact that Josh was promoted and I wasn't, yes.",
        answers: ["resent"],
        pairBank: [
          "acknowledge",
          "agonising",
          "comfort",
          "disgusted",
          "moaning",
          "rejoicing",
          "resent",
        ],
      },
      {
        prompt: "We all need to ___ Joyce at such a difficult time for her.",
        answers: ["comfort"],
        pairBank: [
          "acknowledge",
          "agonising",
          "comfort",
          "disgusted",
          "moaning",
          "rejoicing",
          "resent",
        ],
      },
      {
        prompt:
          "Monica's absolutely determined to get this law changed. I've never seen her so ___ about anything before.",
        answers: ["resolute"],
        pairBank: ["disillusioned", "glum", "resolute"],
      },
      {
        prompt: "You look a bit ___ today. Is anything the matter?",
        answers: ["glum"],
        pairBank: ["disillusioned", "glum", "resolute"],
      },
      {
        prompt: "Joe said he's so ___ with his job he's thinking of quitting.",
        answers: ["disillusioned"],
        pairBank: ["disillusioned", "glum", "resolute"],
      },
      {
        prompt: "No one knows exactly what the ___ of this action will be.",
        answers: ["consequences"],
        pairBank: ["apathy", "consequences", "dignity", "inertia"],
      },
      {
        prompt: "I thought the Prime Minister handled her resignation speech with great ___.",
        answers: ["dignity"],
        pairBank: ["apathy", "consequences", "dignity", "inertia"],
      },
      {
        prompt:
          "The bureaucratic system in this country is suffering from extreme ___. Nothing ever gets done!",
        answers: ["inertia"],
        pairBank: ["apathy", "consequences", "dignity", "inertia"],
      },
      {
        prompt:
          "There's just so much ___ from young people these days when it comes to politics. They're just not interested.",
        answers: ["apathy"],
        pairBank: ["apathy", "consequences", "dignity", "inertia"],
      },
    ],
  },
  {
    letter: "D",
    type: "circle",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt:
          "If he's been bitten by a snake, we'll have to get him to a hospital to get the vaccine / antidote immediately.",
        answers: ["antidote"],
        choices: ["vaccine", "antidote"],
      },
      {
        prompt:
          "They give most children a number of vaccines / antidotes these days to stop them getting serious diseases.",
        answers: ["vaccines"],
        choices: ["vaccines", "antidotes"],
      },
      {
        prompt: "Have you been inoculated / injected against tetanus?",
        answers: ["inoculated"],
        choices: ["inoculated", "injected"],
      },
      {
        prompt: "The symptoms are small red spots and slight skin irritation / annoyance.",
        answers: ["irritation"],
        choices: ["irritation", "annoyance"],
      },
      {
        prompt: "I've cut my finger. Have you got plaster / a plaster?",
        answers: ["a plaster"],
        choices: ["plaster", "a plaster"],
      },
      {
        prompt: "Richie's broken his leg and it's in plaster / a plaster.",
        answers: ["plaster"],
        choices: ["plaster", "a plaster"],
      },
      {
        prompt: "My diagnosis / prognosis is that you're suffering from stress.",
        answers: ["diagnosis"],
        choices: ["diagnosis", "prognosis"],
      },
      {
        prompt: "If you carry on taking the tablets, then your diagnosis / prognosis is excellent.",
        answers: ["prognosis"],
        choices: ["diagnosis", "prognosis"],
      },
      {
        prompt:
          "Preventive / Protective medicine's all about not getting diseases rather than curing them after you've got them, isn't it?",
        answers: ["Preventive"],
        choices: ["Preventive", "Protective"],
      },
      {
        prompt: "My grandmother spent the last two years of her life in a nursing house / home.",
        answers: ["home"],
        choices: ["house", "home"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Complete using the words in the box in the correct form.",
    bank: [
      "administer",
      "admit",
      "agony",
      "consultant",
      "diagnosis",
      "leave",
      "numb",
      "paralysis",
      "prescribe",
      "side",
      "syringe",
      "ward",
    ],
    title: "26th August",
    passage:
      "I haven't written anything for about two weeks, so it's time to catch up on what's been going on. So, the morning after my last entry, I woke up in (1) ___. I've never felt so bad in my life. In fact, it felt like I'd been shot in the stomach. I immediately arranged to go on sick (2) ___ from work. Then I called the doctor, who came that morning and (3) ___ some medicine for me. I took it for about two days but my stomach was still really bad, so I called the doctor again. He said I'd have to be (4) ___ to hospital! Well, I've never been in hospital in my life. They took me in an ambulance and put me in a (5) ___ with about 20 other people. In the afternoon, the (6) ___ came to see me. Her (7) ___ was that I'd got some kind of ulcer caused by bacteria. She said they'd have to (8) ___ antibiotics via an intravenous drip. So, basically for the next six days I had a big (9) ___ sticking into my arm pumping in antibiotics on a regular basis. It wasn't much fun, but I did start to feel better pretty quickly. One problem, though, was that the drugs did produce one strange (10) ___ effect. Apparently that sometimes happens. The whole of the left side of my face went (11) ___. It wasn't exactly (12) ___ because I could still move my cheek – I just couldn't feel it. Very weird! Anyway, I'm home now, and feeling fine. And back to work tomorrow, thank goodness.",
    items: [
      { prompt: "1", answers: ["agony"] },
      { prompt: "2", answers: ["leave"] },
      { prompt: "3", answers: ["prescribed"] },
      { prompt: "4", answers: ["admitted"] },
      { prompt: "5", answers: ["ward"] },
      { prompt: "6", answers: ["consultant"] },
      { prompt: "7", answers: ["diagnosis"] },
      { prompt: "8", answers: ["administer"] },
      { prompt: "9", answers: ["syringe"] },
      { prompt: "10", answers: ["side"] },
      { prompt: "11", answers: ["numb"] },
      { prompt: "12", answers: ["paralysis"] },
    ],
  },
  {
    letter: "F",
    type: "circle",
    instruction: "Choose the correct word.",
    items: [
      {
        prompt: "I don't know how I'm going to summon up / back the courage to tell Dad.",
        answers: ["up"],
        choices: ["up", "back"],
      },
      {
        prompt:
          "It really got me out / down when the doctor said I'd have to be off work for eight weeks.",
        answers: ["down"],
        choices: ["out", "down"],
      },
      {
        prompt:
          "Grandpa says his leg's playing up / around again so he's not going to come for a walk with us.",
        answers: ["up"],
        choices: ["up", "around"],
      },
      {
        prompt: "Did it take June a long time to get over / by her glandular fever?",
        answers: ["over"],
        choices: ["over", "by"],
      },
      {
        prompt: "We all creased up / off when Nick walked in wearing a skirt.",
        answers: ["up"],
        choices: ["up", "off"],
      },
      {
        prompt:
          "Antony says he felt a little dizzy when he came round / back from the anaesthetic.",
        answers: ["round"],
        choices: ["round", "back"],
      },
      {
        prompt: "These carrots have shrivelled up / down a bit so I think I'll throw them out.",
        answers: ["up"],
        choices: ["up", "down"],
      },
      {
        prompt: "Jerry's come out / over in spots all over his face.",
        answers: ["out"],
        choices: ["out", "over"],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Write a phrasal verb from the box in the correct form in each gap.",
    bank: [
      "black out",
      "cotton on",
      "follow up",
      "go down",
      "lash out",
      "pass away",
      "pull through",
      "ward off",
    ],
    items: [
      {
        prompt:
          "Mr Deacon next door had a very serious operation. Apparently, it's a miracle he ___.",
        answers: ["pulled through"],
      },
      {
        prompt:
          "The first comedian didn't ___ well with the audience at all and he was booed off the stage.",
        answers: ["go down"],
      },
      {
        prompt: "It took Terry a while to ___ to the fact I was joking.",
        answers: ["cotton on"],
      },
      {
        prompt: "There's no point ___ at Dr Barker. She's not responsible for what's happened.",
        answers: ["lashing out"],
      },
      {
        prompt:
          "I don't know what happened. I was just sitting at my desk and I suddenly ___ for a few minutes.",
        answers: ["blacked out"],
      },
      {
        prompt: "In some cultures, they wear jewellery to ___ evil spirits.",
        answers: ["ward off"],
      },
      {
        prompt:
          "The researchers ___ a number of patients who had taken the drug to determine what side effects they had experienced.",
        answers: ["followed up"],
      },
      {
        prompt:
          "Susie, I'm afraid I've got some bad news. Your grandmother ___ peacefully during the night.",
        answers: ["passed away"],
      },
    ],
  },
  {
    letter: "H",
    type: "tick",
    instruction:
      "Phrasal verbs with *through*, such as *pull through*, sometimes contain the idea of completing something successfully. Tick the phrasal verbs in these sentences which contain that idea.",
    items: [
      {
        prompt: "It's going to be tough but we'll **muddle through** somehow, you'll see.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt:
          "I was **going through** my wardrobe when I found these jeans. Would you like them?",
        answers: [""],
        tick: false,
      },
      {
        prompt: "I'm determined to **see this through** to the bitter end.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt:
          "Eliot did well in physics, but he only just **scraped through** his chemistry exam.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "Truth and justice will **win through** in the end – they always do.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "The government's totally committed to **carrying through** these reforms.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "I want you kids to be ___ your best behaviour tonight.",
        answers: ["on"],
      },
      {
        prompt: "My father's been ___ poor health for a while now.",
        answers: ["in"],
      },
      {
        prompt: "You shouldn't have reacted ___ getting so annoyed.",
        answers: ["by"],
      },
      {
        prompt: "We were always polite ___ our teachers when I was at school.",
        answers: ["to"],
      },
      {
        prompt: "I don't think I'll ever be rich, but you live ___ hope, don't you?",
        answers: ["in"],
      },
      {
        prompt: "I hope I live to the grand old age ___ 94!",
        answers: ["of"],
      },
      {
        prompt: "I am writing ___ response to your letter of 15th July.",
        answers: ["in"],
      },
      {
        prompt: "So ___ effect what you're saying is that I'm being made redundant.",
        answers: ["in"],
      },
      {
        prompt: "Sue left and, ___ a consequence, I was promoted to Senior Nurse!",
        answers: ["as"],
      },
      {
        prompt: "I know I did the wrong thing, but I was acting ___ good faith, you know.",
        answers: ["in"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Complete using the words in the box in the correct form.",
    bank: ["adverse", "aggressive", "alternative", "dire", "health", "polite", "quality"],
    items: [
      {
        prompt: "Do you know what time the ___ centre opens in the morning?",
        answers: ["health"],
      },
      {
        prompt:
          "What we do here is ensure that our terminally ill patients get the best ___ of life possible.",
        answers: ["quality"],
      },
      {
        prompt: "Of course hitting someone's an example of ___ behaviour!",
        answers: ["aggressive"],
      },
      {
        prompt:
          "There shouldn't be any ___ effects with these pills, but if there are, let me know.",
        answers: ["adverse"],
      },
      {
        prompt: "I hate the thought of standing there making ___ conversation to strangers.",
        answers: ["polite"],
      },
      {
        prompt:
          "The consequences could be ___ if you don't start eating properly and get some exercise.",
        answers: ["dire"],
      },
      {
        prompt: "Some doctors think there's a lot to be said for ___ medicine.",
        answers: ["alternative"],
      },
    ],
  },
  {
    letter: "K",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "I used to be ___ against plastic surgery but I've changed my mind now.\nThere was ___ silence throughout the room, and I realised my joke had offended people.\nIf you do that again you'll be in ___ trouble!",
        answers: ["dead"],
      },
      {
        prompt:
          "If you treat people well, they usually respond in ___.\nI didn't say anything of the ___!\nThat was very ___ of you to help Mrs Taylor carry her shopping.",
        answers: ["kind"],
      },
      {
        prompt:
          "The play really came to ___ in the second act.\nDarren asked me to go with him to the prom; 'Not on your ___!', I told him.\nYou know you're putting your ___ at risk by smoking, don't you?",
        answers: ["life"],
      },
      {
        prompt:
          "The way Hilary treats Carl just makes me ___.\nWe were worried ___ because we had no idea where Karen was and she hadn't called.\nI'm not feeling well at all, so I think I'm going to call in ___ this morning.",
        answers: ["sick"],
      },
      {
        prompt:
          "We only went there for a ___; we didn't know it would cause so much trouble.\nYou always have to have the last ___, don't you?\nIt's a ___ a minute when Daniel's around.",
        answers: ["laugh"],
      },
      {
        prompt:
          "She only said that for ___; she doesn't really believe it.\nThe new regulations will come into ___ from midnight tonight.\nCaffeine has very little ___ on me, so I can sleep at night however many cups of coffee I drink.",
        answers: ["effect"],
      },
    ],
  },
  {
    letter: "L",
    type: "transform",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "Spending two weeks in hospital was very different from lying on the beach!\ncry\nSpending two weeks in hospital was ___ lying on the beach!",
        answers: ["a far cry from"],
      },
      {
        prompt: "The medicine should start working soon.\nbenefits\nYou should ___ soon.",
        answers: ["feel the benefits of the medicine", "see the benefits of the medicine"],
      },
      {
        prompt: "I just did what the sergeant ordered me to do, sir.\nacting\nI ___, sir.",
        answers: [
          "was just acting on the sergeant's orders",
          "was just acting on the sergeants orders",
        ],
      },
      {
        prompt:
          "I had no idea everyone would react so violently to my suggestion.\ncause\nI had no idea I ___ by suggesting that.",
        answers: ["would cause such a violent reaction"],
      },
      {
        prompt:
          "Don't you think you should be a bit more respectful to them, Edward?\ntreat\nDon't you think you should ___, Edward?",
        answers: ["treat them with a bit more respect"],
      },
      {
        prompt: "Alan's got food poisoning.\ntaken\nAlan ___ food poisoning.",
        // Printed key OCR reads "take"; collocation is "be taken ill with".
        answers: ["has been taken ill with", "has been take ill with"],
      },
    ],
  },
  {
    letter: "M",
    instruction: "Each of the words in bold is incorrect. Rewrite them correctly.",
    items: [
      {
        prompt: "Thanks for inviting me but I think I'll give it a **leave**, if you don't mind.",
        answers: ["miss"],
      },
      {
        prompt:
          "I could have **hit** myself when I invited Claudia to the beach. I'd completely forgotten she's got to stay indoors until she's completely recovered.",
        answers: ["kicked"],
      },
      {
        prompt:
          "I'm going to be in plaster for six months so I'm just going to have to **smile** and bear it.",
        answers: ["grin"],
      },
      {
        prompt: "**Hold** your hair on! It's nothing to get upset about, you know.",
        answers: ["Keep"],
      },
      {
        prompt:
          "I know you were angry but there was no need to fly off the **doorknob** like that.",
        answers: ["handle"],
      },
      {
        prompt:
          "After working all day, I like to go out with some friends just to let off **air**.",
        answers: ["steam"],
      },
      {
        prompt:
          "The best way to deal with bullies is to give them a taste of their own **tablets**.",
        answers: ["medicine"],
      },
      {
        prompt:
          "They're closing the local hospital and everyone round here is up in **guns** about it.",
        answers: ["arms"],
      },
      {
        prompt:
          "Fiona's offered to help you. Don't ask why – never look a gift **cow** in the mouth.",
        answers: ["horse"],
      },
      {
        prompt:
          "You could complain to her boss, but it's probably better just to let sleeping **cats** lie.",
        answers: ["dogs"],
      },
      {
        prompt: "What's done is done – there's no point crying over spilt **liquid**.",
        answers: ["milk"],
      },
      {
        prompt:
          "It was hard to keep a **plain** face when Jenny told me how Toby had broken his arm.",
        answers: ["straight"],
      },
    ],
  },
  {
    letter: "N",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt: "Colin became a political ___ when he was at university. (**ACT**)",
        answers: ["activist"],
      },
      {
        prompt: "Do you know the ___ of the word 'handsome'? (**DERIVE**)",
        answers: ["derivation"],
      },
      {
        prompt:
          "I know it's a bit annoying but there's no need to ___ to such an extent. (**ACT**)",
        answers: ["overreact"],
      },
      {
        prompt: "Have you got any ___ in your toes at all, Mr Babcock? (**SENSE**)",
        answers: ["sensation"],
      },
      {
        prompt: "We stood there watching the ___ drama with shock on our faces. (**FOLD**)",
        answers: ["unfolding"],
      },
      {
        prompt: "In medicine, ___ is always better than cure. (**PREVENT**)",
        answers: ["prevention"],
      },
      {
        prompt:
          "If one of our nurses has acted ___, you can be assured we will take the strongest possible action against him or her. (**NEGLECT**)",
        answers: ["negligently"],
      },
      {
        prompt: "It's ___ even trying. We'll never get to the hospital in time. (**FRUIT**)",
        answers: ["fruitless"],
      },
      {
        prompt:
          "We were all jumping around ___ in the corridor, desperately waiting to hear if it was a boy or a girl. (**PATIENT**)",
        answers: ["impatiently"],
      },
      {
        prompt: "Do you really think your plans are going to come to ___? (**FRUIT**)",
        answers: ["fruition"],
      },
      {
        prompt:
          "By the angry looks on people's faces, I would say there was widespread ___ for the proposed changes to the health centre's opening times. (**APPROVE**)",
        answers: ["disapproval"],
      },
      {
        prompt:
          "I used to think I could change the world, but then ___ set in when I reached my early thirties. (**ILLUSION**)",
        answers: ["disillusionment"],
      },
      {
        prompt:
          "I can't believe you forgot to get your wife a birthday present. You're so ___ sometimes! (**NEGLECT**)",
        answers: ["neglectful"],
      },
      {
        prompt: "She told me she's not ___ in the slightest for what she said. (**REGRET**)",
        answers: ["regretful"],
      },
      {
        prompt: "The whole incident was extremely ___. (**REGRET**)",
        answers: ["regrettable"],
      },
      {
        prompt:
          "There's a lot of ___ with the government at the moment. I think they might well get kicked out at the next election. (**CONTENT**)",
        answers: ["discontent", "discontentment"],
      },
      {
        prompt:
          "As I told Rose how I felt she was completely ___, so I had no idea at all what she was thinking. (**RESPOND**)",
        answers: ["unresponsive"],
      },
    ],
  },
  {
    letter: "O",
    instruction:
      "Use the word given in capitals at the end of the line to form a word that fits in the space in the same line.",
    title: "Voluntary euthanasia",
    passage:
      "There are many moral issues which remain (1 RESOLVE) ___ to this day. One of these is voluntary euthanasia. Let's say there is a patient who has a terminal disease. All possible treatments known to science are (2 EFFECT) ___. There's no cure, and no hope. The patient's death from this disease at some point in the future is (3 AVOID) ___. Most of us would say that, as long as the patient is fairly comfortable and pain-free, there's no moral issue. But what if the patient is in extreme agony? They cannot live (4 DEPEND) ___ of machines and 24-hour care. What if the patient (5 RESOLVE) ___ and continually asks for their life to be brought to an end by doctors? Should the doctors refuse? At present, in most countries, there are laws against voluntary euthanasia. But from a moral point of view, we have to (6 KNOW) ___ that there is a problem. Do the doctors really have the right to be (7 SENSE) ___ to the patient's wishes? On the other hand, opponents of voluntary euthanasia argue that scientific (8 KNOW) ___ is increasing all the time. An incurable disease one day may be curable the next. They also argue that if the law was changed, the (9 RESULT) ___ situation would put doctors in a much worse position. They currently have no choice. Do we as a society have the right to expect doctors to (10 HAND) ___ such a difficult and complex issue?",
    items: [
      { prompt: "1", answers: ["unresolved"] },
      { prompt: "2", answers: ["ineffective"] },
      { prompt: "3", answers: ["unavoidable"] },
      { prompt: "4", answers: ["independently"] },
      { prompt: "5", answers: ["resolutely"] },
      { prompt: "6", answers: ["acknowledge"] },
      { prompt: "7", answers: ["insensitive"] },
      { prompt: "8", answers: ["knowledge"] },
      { prompt: "9", answers: ["resulting", "resultant"] },
      { prompt: "10", answers: ["handle"] },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Reactions",
  D: "Topic vocabulary: Health",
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
    return item.answers.some((answer) => answersMatch(answer, value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit18Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 18 answers?")) return;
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
    <article id="c1-u18-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "E" || exercise.letter === "O" ? (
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
                  const correct = isCorrect(item, value);
                  const hasResponse =
                    exercise.type === "tick"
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
                      {exercise.type === "circle" && item.choices ? (
                        <CircleItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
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
                      ) : exercise.type === "transform" ? (
                        <TransformItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          checked={isChecked}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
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
  const withCue = letter === "O";
  const splitter = withCue ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match = withCue
          ? part.match(/^\((\d+) ([A-Z]+)\) ___$/)
          : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = withCue ? match[2] : undefined;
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
  const answer = item.answers[0] ?? "";
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt c1-inline-choice">
        {formatPrompt(before)}
        <span className="c1-inline-options" role="radiogroup" aria-label={`Answer for ${id}`}>
          {options.map((option, optionIndex) => {
            const isAnswer = normalise(option) === normalise(answer);
            const selected = revealed ? isAnswer : normalise(value) === normalise(option);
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
                      revealed
                        ? isAnswer
                          ? "correct"
                          : undefined
                        : isChecked && selected
                          ? correct
                            ? "correct"
                            : "incorrect"
                          : undefined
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
      {isChecked && !revealed && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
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
        <span>{formatPrompt(item.prompt)}</span>
      </label>
      {isChecked && <AnswerFeedback result={correct ? "correct" : "incorrect"} />}
      {revealed && (
        <span className="d1-workbook-solution">Answer: {item.tick ? "✓" : "(no tick)"}</span>
      )}
    </div>
  );
}

function TransformItem({
  id,
  item,
  value,
  save,
  checked,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  const lines = item.prompt.split("\n");
  const cue = lines[1] ?? "";
  const gapLine = lines[2] ?? lines[lines.length - 1] ?? "";
  const parts = gapLine.split("___");
  const correct = isCorrect(item, value);
  return (
    <div className="c1-u2-paired">
      <span>{formatPrompt(lines[0] ?? "")}</span>
      <strong className="c1-part-of-speech">{cue}</strong>
      <span>
        {parts.map((segment, blankIndex) => (
          <span key={blankIndex}>
            {formatPrompt(segment)}
            {blankIndex < parts.length - 1 && (
              <input
                className="d1-workbook-field"
                aria-label={`Exercise ${letter}, item ${index + 1}`}
                value={value}
                onChange={(event) => save(id, event.target.value)}
                data-result={
                  checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
                }
              />
            )}
          </span>
        ))}
      </span>
      {checked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers.join(" / ")}</span>}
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
