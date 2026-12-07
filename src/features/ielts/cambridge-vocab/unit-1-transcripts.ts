/** Unit 1 recording scripts (book pp. 156–157), keyed by CD track label. */

import { UNIT_2_TRANSCRIPTS } from "./unit-2-transcripts";
import { UNIT_3_TRANSCRIPTS } from "./unit-3-transcripts";
import { UNIT_4_TRANSCRIPTS } from "./unit-4-transcripts";
import { UNIT_5_TRANSCRIPTS } from "./unit-5-transcripts";
import { UNIT_6_TRANSCRIPTS } from "./unit-6-transcripts";
import { UNIT_7_TRANSCRIPTS } from "./unit-7-transcripts";
import { UNIT_8_TRANSCRIPTS } from "./unit-8-transcripts";
import { UNIT_9_TRANSCRIPTS } from "./unit-9-transcripts";
import { UNIT_10_TRANSCRIPTS } from "./unit-10-transcripts";
import { UNIT_11_TRANSCRIPTS } from "./unit-11-transcripts";
import { UNIT_12_TRANSCRIPTS } from "./unit-12-transcripts";
import { UNIT_13_TRANSCRIPTS } from "./unit-13-transcripts";
import { UNIT_14_TRANSCRIPTS } from "./unit-14-transcripts";
import { UNIT_15_TRANSCRIPTS } from "./unit-15-transcripts";
import { UNIT_16_TRANSCRIPTS } from "./unit-16-transcripts";
import { UNIT_17_TRANSCRIPTS } from "./unit-17-transcripts";
import { UNIT_18_TRANSCRIPTS } from "./unit-18-transcripts";
import { UNIT_19_TRANSCRIPTS } from "./unit-19-transcripts";
import { UNIT_20_TRANSCRIPTS } from "./unit-20-transcripts";
import { UNIT_22_TRANSCRIPTS } from "./unit-22-transcripts";

export type CvTranscriptLine = {
  speaker?: string;
  text: string;
};

export type CvTranscript = {
  track: string;
  title: string;
  lines: readonly CvTranscriptLine[];
};

export const UNIT_1_TRANSCRIPTS: Readonly<Record<string, CvTranscript>> = {
  "1a": {
    track: "1a",
    title: "Recording 1a",
    lines: [
      {
        speaker: "Speaker A",
        text: "On Mondays at school a group of us always talk about whatever movies we saw at the weekend. On Saturdays I often get together with my classmates and we see all the latest releases together. I can’t remember the last time I saw a film with my parents — we just don’t have much in common any more.",
      },
      {
        speaker: "Speaker B",
        text: "My parents are both teachers so you’d imagine I’d have no trouble at all academically. When I was little it was great because we had a really great relationship. But nowadays all we seem to do is argue and that causes a lot of conflict between us, so I don’t really feel I can go to them for help. My friends aren’t much help either as they’ve all got the same problem. Thank goodness I get on really well with my tutor at university. She’s very approachable and, if I’m struggling with an assignment, I find her advice really helps me.",
      },
      {
        speaker: "Speaker C",
        text: "My parents are quite old so I feel as though they’re out of touch with the modern world. They don’t seem to have any idea of what things cost. I’m hoping to get a car in the next few months but I’ll be taking my older brother along to help. We used to fight a lot when we were growing up but there’s a really close bond between us now. He’s already had a few cars so I’m sure he’ll be a great help.",
      },
      {
        speaker: "Speaker D",
        text: "I play the violin and the piano and my grandad is a great cello player. A lot of my friends at school listen to all the popular bands and singers, but my tastes are totally different. I prefer classical music and they just don’t understand it at all. Luckily Grandad shares my taste, so we often buy CDs and talk about them together.",
      },
    ],
  },
  "1b": {
    track: "1b",
    title: "Recording 1b",
    lines: [
      { speaker: "Teacher", text: "Tell me about your family." },
      {
        speaker: "Student",
        text: "Well, my immediate family is relatively small, just my parents, my two brothers and me. But both of my parents come from very large families so my extended family is very large — I have 25 cousins! Our family gatherings are pretty chaotic, but fun. We’re a very close-knit family. Even though we don’t live together any more, the family ties are still very strong. When we were little there wasn’t very much sibling rivalry between us. I think it’s because we had a very stable upbringing. Both of my parents played a very active role in our school life, and our home life, and they taught us to resolve our conflicts in a very fair way. I consider myself very lucky.",
      },
      { speaker: "Teacher", text: "Who are you most similar to in your family?" },
      {
        speaker: "Student",
        text: "Well, you can see a very clear family resemblance between my brothers and me, but everyone tells me that the physical resemblance between me and my maternal grandmother is very striking. Sadly, I never got to meet her because she died before I was born. But I’ve seen photographs of her at my age and we’re quite alike. Other than that, I think I have my father’s temperament — we’re both very stubborn! But, thankfully, I also inherited his mathematical brain!",
      },
      { speaker: "Teacher", text: "And what do you think it takes to be a good parent?" },
      {
        speaker: "Student",
        text: "Well, I don’t think just anyone can be a good parent. Not everyone has the right instincts. I think I have a very strong maternal instinct, because I love taking care of small children. So I hope to become a mother one day. I think it takes a great deal of patience and love.",
      },
    ],
  },
  "1c": {
    track: "1c",
    title: "Recording 1c",
    lines: [
      {
        speaker: "Narrator",
        text: "You will hear the director of a child-care centre talking to the parent of a new child.",
      },
      {
        speaker: "Director",
        text: "Good morning, my name is Bob Ferguson and I’m the director of Ascot Child Care Centre.",
      },
      {
        speaker: "Mother",
        text: "Good morning, I’m Sallyanne Cullen. I made an appointment to enrol my daughter.",
      },
      {
        speaker: "Director",
        text: "That’s right, I’ve got the application form right here. Now, first I need some personal details. So the family name is Cullen, is that right?",
      },
      { speaker: "Mother", text: "That’s right." },
      {
        speaker: "Director",
        text: "Now, what about your daughter, what does she like to be called?",
      },
      {
        speaker: "Mother",
        text: "Oh, her name is Alexandra, but we all just call her Alex, A-L-E-X.",
      },
      {
        speaker: "Director",
        text: "Great. As you know, we organise the children into different age groups. There’s the babies’ group, the toddlers, aged 2 to 3, and the pre-schoolers — they’re aged 4 to 5. How old is your daughter?",
      },
      {
        speaker: "Mother",
        text: "Well, she’d go into the toddler group — she’s just turned three.",
      },
      {
        speaker: "Director",
        text: "And we always like to make a note of our children’s birthdays so we can celebrate it all together if they are at the centre on that day. When was she born?",
      },
      { speaker: "Mother", text: "Oh, erm, the 8 of November." },
      {
        speaker: "Director",
        text: "Fine. And we also find it’s a great help to know about siblings — sometimes, a problem at the centre can be related to problems with a sibling. Does she have any brothers or sisters?",
      },
      { speaker: "Mother", text: "Yes, a brother, Fraser. He’s two years older." },
      { speaker: "Director", text: "So that would make him five, is that right?" },
      { speaker: "Mother", text: "Yes, that’s right." },
      {
        speaker: "Director",
        text: "Fine. Now, we also need a contact address. Where do you live?",
      },
      { speaker: "Mother", text: "It’s 108 Park Road, that’s P-A-R-K, Maidstone." },
      {
        speaker: "Director",
        text: "Good. Now, last of all, we need a telephone number we can call if there are any problems.",
      },
      {
        speaker: "Mother",
        text: "Oh, well, I’ll be at work and so will my husband, so the best number to call is 34678890.",
      },
      { speaker: "Director", text: "Right, and is that a close relative?" },
      { speaker: "Mother", text: "Yes, it’s my mother-in-law’s number." },
      {
        speaker: "Director",
        text: "We prefer to make a note of how the person is related to the child, so I’ll write down ‘grandmother’.",
      },
      { speaker: "Mother", text: "Yes, that does make more sense!" },
      {
        speaker: "Director",
        text: "Now, that’s all of the personal details. We also like to try and get a picture of your child’s personal development. Can you tell me if there are any specific problems she’s having? For example, does she get on well with other children? Is sleeping a problem?",
      },
      {
        speaker: "Mother",
        text: "Oh, she gets on well with others, I think, but she does have trouble sleeping. We gave up her daytime nap a long time ago!",
      },
      {
        speaker: "Director",
        text: "That’s good to know, I’ll make a note of that. She can just have some quiet time while the others are resting if she likes.",
      },
      { speaker: "Mother", text: "That should be fine. She enjoys drawing quietly." },
      {
        speaker: "Director",
        text: "Right. Now what about other skills? We occasionally take the children swimming, fully supervised of course, and we only go in a paddling pool as we don’t expect them to swim by themselves yet. Does your daughter need a lot of help getting changed?",
      },
      {
        speaker: "Mother",
        text: "No, not at all. In fact she’s been able to get dressed in the mornings for over a year now, so no problems there!",
      },
      {
        speaker: "Director",
        text: "That must be a big help for you! Now, what about the child-care arrangements? Are there any specific days you require?",
      },
      {
        speaker: "Mother",
        text: "Well, I work Monday to Wednesday, but my mother-in-law has agreed to look after her on Wednesdays.",
      },
      {
        speaker: "Director",
        text: "So does that mean that you’ll just need Monday and Tuesday for now?",
      },
      { speaker: "Mother", text: "That’s right." },
      {
        speaker: "Director",
        text: "And what about the pick-up time? We offer extended hours for parents who work a great distance away.",
      },
      {
        speaker: "Mother",
        text: "Hmm … I work until 3 o’clock, but it takes me about half an hour to drive home, so ideally I’d like to pick her up at four if that’s OK.",
      },
      {
        speaker: "Director",
        text: "That will be fine. Now is there any other information you’d like to…",
      },
    ],
  },
};

export function cambridgeVocabTranscript(track: string): CvTranscript | null {
  return (
    UNIT_1_TRANSCRIPTS[track] ??
    UNIT_2_TRANSCRIPTS[track] ??
    UNIT_3_TRANSCRIPTS[track] ??
    UNIT_4_TRANSCRIPTS[track] ??
    UNIT_5_TRANSCRIPTS[track] ??
    UNIT_6_TRANSCRIPTS[track] ??
    UNIT_7_TRANSCRIPTS[track] ??
    UNIT_8_TRANSCRIPTS[track] ??
    UNIT_9_TRANSCRIPTS[track] ??
    UNIT_10_TRANSCRIPTS[track] ??
    UNIT_11_TRANSCRIPTS[track] ??
    UNIT_12_TRANSCRIPTS[track] ??
    UNIT_13_TRANSCRIPTS[track] ??
    UNIT_14_TRANSCRIPTS[track] ??
    UNIT_15_TRANSCRIPTS[track] ??
    UNIT_16_TRANSCRIPTS[track] ??
    UNIT_17_TRANSCRIPTS[track] ??
    UNIT_18_TRANSCRIPTS[track] ??
    UNIT_19_TRANSCRIPTS[track] ??
    UNIT_20_TRANSCRIPTS[track] ??
    UNIT_22_TRANSCRIPTS[track] ??
    null
  );
}
