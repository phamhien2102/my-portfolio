import type { OfficialListening } from "../types";

export const ap4Test3Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap4-test-3.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Wayside Camera Club",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–4",
          instructions: "Complete the form below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Wayside Camera Club membership form",
          sections: [
            {
              items: [
                {
                  kind: "text",
                  text: "Name: Dan Green",
                },
                {
                  kind: "text",
                  text: "Email address: dan1068@market.com",
                },
                {
                  kind: "gap",
                  n: 1,
                  text: "Home address: 52 ____ Street, Peacetown",
                  answer: ["Marrowfield", "marrowfield"],
                  why: 'Dan: "It\'s 52 Marrowfield Street." — Breda: "Is that M-A double R-O-W-F-I-E-L-D?" — Dan: "That\'s right."',
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "Heard about us: from a ____",
                  answer: ["relative"],
                  why: 'Dan: "...this time, well, I was talking to a relative the other day and he suggested it."',
                },
                {
                  kind: "text",
                  text: "Reasons for joining:",
                },
                {
                  kind: "text",
                  text: "– to enter competitions",
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "– to ____",
                  answer: ["socialise", "socialize"],
                  why: 'Dan: "Well, I also like to socialise with other photographers."',
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "Type of membership: ____ membership (£30)",
                  answer: ["full"],
                  why: 'Breda: "It\'s £30 a year for full membership or £20 a year if you\'re an associate." — Dan: "I think I\'ll go for the full membership, then."',
                },
              ],
            },
          ],
        },
        {
          kind: "table",
          title: "Questions 5–10",
          instructions: "Complete the table below.",
          limit: "NO MORE THAN TWO WORDS",
          caption: "Photography competitions",
          columns: ["Title of competition", "Instructions", "Feedback to Dan"],
          rows: [
            ["'{{5}}'", "A scene in the home", "The picture's composition was not good."],
            ["'Beautiful Sunsets'", "Scene must show some {{6}}", "The {{7}} was wrong."],
            ["'{{8}}'", "Scene must show {{9}}", "The photograph was too {{10}}."],
          ],
          gaps: [
            {
              n: 5,
              answer: ["Domestic Life", "domestic life"],
              why: "Dan: \"Well, the theme was entitled 'Domestic Life'.\"",
            },
            {
              n: 6,
              answer: ["clouds"],
              why: 'Dan: "The instructions were to capture the clouds as well — it couldn\'t just be blue sky and a setting sun."',
            },
            {
              n: 7,
              answer: ["timing"],
              why: 'Dan says he should have waited a bit longer, and Breda replies: "I see. So the timing wasn\'t right."',
            },
            {
              n: 8,
              answer: ["Animal Magic", "animal magic"],
              why: "Dan: \"And then the third competition I entered was called 'Animal Magic'.\"",
            },
            {
              n: 9,
              answer: ["animal movement", "movement"],
              why: 'Breda: "...because animals move all the time." — Dan: "That\'s what we had to show — there had to be some movement in the scene."',
            },
            {
              n: 10,
              answer: ["dark"],
              why: 'Dan: "...I took it at night and, well, I suspected that it was a bit dark, which is what I was told."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Breda",
          text: "Hello, Wayside Camera Club, Breda speaking.",
        },
        {
          speaker: "Dan",
          text: "Oh, hello, um, my name's Dan and I'd like to join your club.",
        },
        {
          speaker: "Breda",
          text: "That's great, Dan. We have an application form — would you like to complete it over the phone, then you can ask any questions you might have?",
        },
        {
          speaker: "Dan",
          text: "Oh, yes, thanks.",
        },
        {
          speaker: "Breda",
          text: "OK, so what's your family name?",
        },
        {
          speaker: "Dan",
          text: "It's Green — Dan Green.",
        },
        {
          speaker: "Breda",
          text: "So — can I take your email address?",
        },
        {
          speaker: "Dan",
          text: "Yes, it's dan1068@market.com.",
        },
        {
          speaker: "Breda",
          text: "Thanks. And what about your home address?",
        },
        {
          speaker: "Dan",
          text: "Well, I'm about ten miles away from your club in Peacetown. I live in a house there.",
        },
        {
          speaker: "Breda",
          text: "OK, so what's the house number and street?",
        },
        {
          speaker: "Dan",
          text: "It's 52 Marrowfield Street.",
        },
        {
          speaker: "Breda",
          text: "Is that M-A double R-O-W-F-I-E-L-D?",
        },
        {
          speaker: "Dan",
          text: "That's right.",
        },
        {
          speaker: "Breda",
          text: "... and that's Peacetown, you said?",
        },
        {
          speaker: "Dan",
          text: "Uhuh.",
        },
        {
          speaker: "Breda",
          text: "So how did you hear about our club? Did you look on the internet?",
        },
        {
          speaker: "Dan",
          text: "I usually do that, but this time, well, I was talking to a relative the other day and he suggested it.",
        },
        {
          speaker: "Breda",
          text: "Oh, is he a member too?",
        },
        {
          speaker: "Dan",
          text: "He belongs to another club — but he'd heard good things about yours.",
        },
        {
          speaker: "Breda",
          text: "OK. So what do you hope to get from joining?",
        },
        {
          speaker: "Dan",
          text: "Well, one thing that really interests me is the competitions that you have. I enjoy entering those.",
        },
        {
          speaker: "Breda",
          text: "Right. Anything else?",
        },
        {
          speaker: "Dan",
          text: "Well, I also like to socialise with other photographers.",
        },
        {
          speaker: "Breda",
          text: "That's great. So what type of membership would you like?",
        },
        {
          speaker: "Dan",
          text: "What are the options?",
        },
        {
          speaker: "Breda",
          text: "It's £30 a year for full membership or £20 a year if you're an associate.",
        },
        {
          speaker: "Dan",
          text: "I think I'll go for the full membership, then.",
        },
        {
          speaker: "Breda",
          text: "That's a good idea because you can't vote in meetings with an associate membership. If I could just find out a bit more about you ...",
        },
        {
          speaker: "Dan",
          text: "OK.",
        },
        {
          speaker: "Breda",
          text: "So you said you wanted to compete — have you ever won any photography competitions?",
        },
        {
          speaker: "Dan",
          text: "Not yet, but I have entered three in the past.",
        },
        {
          speaker: "Breda",
          text: "Oh, that's interesting. So why don't you tell me something about those? Let's start with the first one.",
        },
        {
          speaker: "Dan",
          text: "Well, the theme was entitled 'Domestic Life'.",
        },
        {
          speaker: "Breda",
          text: "I see — so it had to be something related to the home?",
        },
        {
          speaker: "Dan",
          text: "Yeah. I chose to take a photo of a family sitting round the dinner table having a meal, and, um, I didn't win, but I did get some feedback.",
        },
        {
          speaker: "Breda",
          text: "Oh, what did the judges say?",
        },
        {
          speaker: "Dan",
          text: "That it was too 'busy' as a picture.",
        },
        {
          speaker: "Breda",
          text: "Aha — so it was the composition of the picture that they criticised?",
        },
        {
          speaker: "Dan",
          text: "That's right — and once they'd told me that, I could see my mistake.",
        },
        {
          speaker: "Breda",
          text: "So what was the theme of the second competition?",
        },
        {
          speaker: "Dan",
          text: "Well, my university was on the coast and that area gets a lot of beautiful sunsets, so that was the theme.",
        },
        {
          speaker: "Breda",
          text: "Oh, sunsets, that's a great theme.",
        },
        {
          speaker: "Dan",
          text: "Yes. The instructions were to capture the clouds as well — it couldn't just be blue sky and a setting sun.",
        },
        {
          speaker: "Breda",
          text: "Sure, cause they give you all those amazing pinks and purples.",
        },
        {
          speaker: "Dan",
          text: "Yeah — and I thought I'd done that well, but the feedback was that I should have waited a bit longer to get the shot.",
        },
        {
          speaker: "Breda",
          text: "I see. So the timing wasn't right.",
        },
        {
          speaker: "Dan",
          text: "Yes — I took it too soon, basically. And then the third competition I entered was called 'Animal Magic'.",
        },
        {
          speaker: "Breda",
          text: "Well, that's a difficult subject!",
        },
        {
          speaker: "Dan",
          text: "I know! I had to take hundreds of shots.",
        },
        {
          speaker: "Breda",
          text: "I'm sure — because animals move all the time.",
        },
        {
          speaker: "Dan",
          text: "That's what we had to show — there had to be some movement in the scene. I got a great shot of a fox in the end, but I took it at night and, well, I suspected that it was a bit dark, which is what I was told.",
        },
        {
          speaker: "Breda",
          text: "Well Dan — you seem to be really keen and we'd be delighted to have you in our club. I'm sure we can help with all those areas that you've outlined.",
        },
        {
          speaker: "Dan",
          text: "Thanks, that's great.",
        },
      ],
    },
    {
      part: 2,
      title: "Picking Wild Mushrooms",
      audioStartSec: 471,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 11 and 12",
          instructions: "Choose TWO letters, A–E.",
          numbers: [11, 12],
          prompt: "Which TWO warnings does Dan give about picking mushrooms?",
          options: [
            { key: "A", label: "Don't pick more than one variety of mushroom at a time." },
            { key: "B", label: "Don't pick mushrooms near busy roads." },
            { key: "C", label: "Don't eat mushrooms given to you." },
            { key: "D", label: "Don't eat mushrooms while picking them." },
            { key: "E", label: "Don't pick old mushrooms." },
          ],
          answers: ["B", "C"],
          why: 'Dan warns: "you should never consume mushrooms picked by friends or neighbours" (C) and "The other thing to avoid is mushrooms growing beside busy roads for obvious reasons" (B).',
        },
        {
          kind: "mcq2",
          title: "Questions 13 and 14",
          instructions: "Choose TWO letters, A–E.",
          numbers: [13, 14],
          prompt: "Which TWO ideas about wild mushrooms does Dan say are correct?",
          options: [
            { key: "A", label: "Mushrooms should always be peeled before eating." },
            { key: "B", label: "Mushrooms eaten by animals may be unsafe." },
            { key: "C", label: "Cooking destroys toxins in mushrooms." },
            { key: "D", label: "Brightly coloured mushrooms can be edible." },
            { key: "E", label: "All poisonous mushrooms have a bad smell." },
          ],
          answers: ["B", "D"],
          why: 'Dan states: "Some edible mushrooms are bright red, for example" (D) and "just because deer or squirrels eat a particular mushroom doesn\'t mean that you can" (B). Peeling isn\'t necessary (not A) and deadly mushrooms may have no smell (not E).',
        },
        {
          kind: "mcq",
          title: "Questions 15–20",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 15,
              text: "What advice does Dan give about picking mushrooms in parks?",
              options: [
                { key: "A", label: "Choose wooded areas." },
                { key: "B", label: "Don't disturb wildlife." },
                { key: "C", label: "Get there early." },
              ],
              answer: "C",
              why: 'Dan: "But you need to be there first thing in the morning, as there\'s likely to be a lot of competition — not just from people but wildlife too."',
            },
            {
              n: 16,
              text: "Dan says it is a good idea for beginners to",
              options: [
                { key: "A", label: "use a mushroom app." },
                { key: "B", label: "join a group." },
                { key: "C", label: "take a reference book." },
              ],
              answer: "B",
              why: 'Dan says not to rely on book photos or phone apps with poor signal in woods: "If possible, you should go with a group led by an expert — you\'ll stay safe and learn a lot that way."',
            },
            {
              n: 17,
              text: "What does Dan say is important for conservation?",
              options: [
                { key: "A", label: "selecting only fully grown mushrooms" },
                { key: "B", label: "picking a limited amount of mushrooms" },
                { key: "C", label: "avoiding areas where rare mushroom species grow" },
              ],
              answer: "B",
              why: 'Dan: "You should never pick all the mushrooms in one area — collect only enough for your own needs."',
            },
            {
              n: 18,
              text: "According to Dan, some varieties of wild mushrooms are in decline because there is",
              options: [
                { key: "A", label: "a huge demand for them from restaurants." },
                { key: "B", label: "a lack of rain in this part of the country." },
                { key: "C", label: "a rise in building developments locally." },
              ],
              answer: "C",
              why: 'Dan: "...the biggest problem is that so many new houses have been built in this area in the last ten years... and mushroom habitats have been destroyed."',
            },
            {
              n: 19,
              text: "Dan says that when storing mushrooms, people should",
              options: [
                { key: "A", label: "keep them in the fridge for no more than two days." },
                { key: "B", label: "keep them in a brown bag in a dark room." },
                { key: "C", label: "leave them for a period after washing them." },
              ],
              answer: "A",
              why: "Dan: \"Collect them in a brown paper bag and as soon as you get home, put them in the fridge. They'll be fine for a couple of days, but it's best to cook them as soon as possible...\"",
            },
            {
              n: 20,
              text: "What does Dan say about trying new varieties of mushrooms?",
              options: [
                { key: "A", label: "Experiment with different recipes." },
                { key: "B", label: "Expect some to have a strong taste." },
                { key: "C", label: "Cook them for a long time." },
              ],
              answer: "A",
              why: 'Dan: "Be adventurous! They\'re great in so many dishes — stir fries, risottos, pasta."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Presenter",
          text: "This evening we're delighted to welcome Dan Beagle, who's just written a book on looking for and finding food in the wild. He's going to tell us everything we need to know about picking wild mushrooms.",
        },
        {
          speaker: "Dan",
          text: "Thank you very much. Well, I need to start by talking about safety. You really need to know what you're doing because some mushrooms are extremely poisonous. Having said that, once you know what to look for, it's really worth doing for the amazing variety of mushrooms available — which you can't get in the shops. But of course, you have to be very careful and that's why I always say you should never consume mushrooms picked by friends or neighbours — always remember that some poisonous mushrooms look very similar to edible ones and it's easy for people to get confused. The other thing to avoid is mushrooms growing beside busy roads for obvious reasons. But nothing beats the taste of freshly picked mushrooms — don't forget that the ones in the shops are often several days old and past their best.",
        },
        {
          speaker: "Dan",
          text: "There are certain ideas about wild mushrooms that it's important to be aware of. Don't listen to people who tell you that it's only OK to eat mushrooms that are pale or dull — this is completely untrue. Some edible mushrooms are bright red, for example. Personally, I prefer mushrooms cooked but it won't do you any harm to eat them uncooked in salads — it's not necessary to peel them. Another thing you should remember is that you can't tell if a mushroom is safe to eat by its smell — some of the most deadly mushrooms have no smell and taste quite nice, apparently. Finally, just because deer or squirrels eat a particular mushroom doesn't mean that you can.",
        },
        {
          speaker: "Dan",
          text: "Of course, mushroom picking is associated with the countryside but if you haven't got a car, your local park can be a great place to start. There are usually a range of habitats where mushrooms grow, such as playing fields and wooded areas. But you need to be there first thing in the morning, as there's likely to be a lot of competition — not just from people but wildlife too. The deer often get the best mushrooms in my local park.",
        },
        {
          speaker: "Dan",
          text: "If you're a complete beginner, I wouldn't recommend going alone or relying on photos in a book, even the one I've written! There are some really good phone apps for identifying mushrooms, but you can't always rely on getting a good signal in the middle of a wood. If possible, you should go with a group led by an expert — you'll stay safe and learn a lot that way.",
        },
        {
          speaker: "Dan",
          text: "Conservation is a really important consideration and you must follow a few basic rules. You should never pick all the mushrooms in one area — collect only enough for your own needs. Be very careful that you don't trample on young mushrooms or other plants. And make sure you don't pick any mushrooms that are endangered and protected by law.",
        },
        {
          speaker: "Dan",
          text: "There's been a decline in some varieties of wild mushrooms in this part of the country. Restaurants are becoming more interested in locally sourced food like wild mushrooms, but the biggest problem is that so many new houses have been built in this area in the last ten years. And more water is being taken from rivers and reservoirs because of this, and mushroom habitats have been destroyed.",
        },
        {
          speaker: "Dan",
          text: "Anyway, a word of advice on storing mushrooms. Collect them in a brown paper bag and as soon as you get home, put them in the fridge. They'll be fine for a couple of days, but it's best to cook them as soon as possible — after washing them really carefully first, of course.",
        },
        {
          speaker: "Dan",
          text: "So everybody knows what a mushroom tastes like, right? Well, you'll be surprised by the huge variety of wild mushrooms there are. Be adventurous! They're great in so many dishes — stir fries, risottos, pasta. But just be aware that some people can react badly to certain varieties so it's a good idea not to eat huge quantities to begin with. OK, so now I'm going to show you ...",
        },
      ],
    },
    {
      part: 3,
      title: "Automation and the Future of Work",
      audioStartSec: 938,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 21 and 22",
          instructions: "Choose TWO letters, A–E.",
          numbers: [21, 22],
          prompt: "Which TWO opinions about the Luddites do the students express?",
          options: [
            { key: "A", label: "Their actions were ineffective." },
            { key: "B", label: "They are still influential today." },
            { key: "C", label: "They have received unfair criticism." },
            { key: "D", label: "They were proved right." },
            { key: "E", label: "Their attitude is understandable." },
          ],
          answers: ["A", "E"],
          why: 'Young Woman: "Yes, and ultimately, they didn\'t achieve anything" (= A). Young Man: "I can see why the Luddites felt so threatened." — Young Woman: "I know. I\'m sure I would have felt the same" (= E).',
        },
        {
          kind: "mcq2",
          title: "Questions 23 and 24",
          instructions: "Choose TWO letters, A–E.",
          numbers: [23, 24],
          prompt: "Which TWO predictions about the future of work are the students doubtful about?",
          options: [
            { key: "A", label: "Work will be more rewarding." },
            { key: "B", label: "Unemployment will fall." },
            { key: "C", label: "People will want to delay retiring." },
            { key: "D", label: "Working hours will be shorter." },
            { key: "E", label: "People will change jobs more frequently." },
          ],
          answers: ["B", "D"],
          why: 'Young Man: "I can\'t see how people are about to have more leisure time, when all the evidence shows people are spending longer than ever at work" (= D). Young Woman: "And what about lower unemployment? I\'m not so sure about that" (= B).',
        },
        {
          kind: "match",
          title: "Questions 25–30",
          instructions:
            "What comment do the students make about each of the following jobs? Choose SIX answers from the box and write the correct letter, A–G, next to Questions 25–30.",
          boxTitle: "Comments",
          questionsHeading: "Jobs",
          choices: [
            { key: "A", label: "These jobs are likely to be at risk." },
            { key: "B", label: "Their role has become more interesting in recent years." },
            {
              key: "C",
              label: "The number of people working in this sector has fallen dramatically.",
            },
            { key: "D", label: "This job will require more qualifications." },
            {
              key: "E",
              label: "Higher disposable income has led to a huge increase in jobs.",
            },
            {
              key: "F",
              label: "There is likely to be a significant rise in demand for this service.",
            },
            { key: "G", label: "Both employment and productivity have risen." },
          ],
          questions: [
            {
              n: 25,
              text: "Accountants",
              answer: "G",
              why: '"...in fact there are more of them than ever. They\'re still really in demand and have become far more efficient."',
            },
            {
              n: 26,
              text: "Hairdressers",
              answer: "E",
              why: '"Yeah because people\'s earning power has gone up so they can afford to spend more on personal services like that."',
            },
            {
              n: 27,
              text: "Administrative staff",
              answer: "B",
              why: 'Secretaries doing dictation and typing were "Really boring compared to these days, when they\'re given much more responsibility and higher status."',
            },
            {
              n: 28,
              text: "Agricultural workers",
              answer: "C",
              why: 'Roughly 25% of the population worked on the land in 1871, whereas "Now it\'s less than 0.2%."',
            },
            {
              n: 29,
              text: "Care workers",
              answer: "F",
              why: '"But now of course this sector will see huge growth."',
            },
            {
              n: 30,
              text: "Bank clerks",
              answer: "A",
              why: '"The future looks quite bleak for bank clerks... technology will certainly make most of the jobs they do now redundant, I think."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Young Man",
          text: "That seminar yesterday on automation and the future of work was really good, wasn't it? Looking at the first industrial revolution in Britain in the 19th century and seeing how people reacted to massive change was a real eye-opener.",
        },
        {
          speaker: "Young Woman",
          text: "Yes. It was interesting to hear how people felt about automation then and what challenges they faced. I didn't know that first started with workers in the textile industry.",
        },
        {
          speaker: "Young Man",
          text: "With those protesting workers called the Luddites destroying their knitting machines because they were so worried about losing their jobs.",
        },
        {
          speaker: "Young Woman",
          text: "Yes, and ultimately, they didn't achieve anything. And anyway, industrialisation created more jobs than it destroyed.",
        },
        {
          speaker: "Young Man",
          text: "Yes, that's true — but it probably didn't seem a positive thing at the time. I can see why the Luddites felt so threatened.",
        },
        {
          speaker: "Young Woman",
          text: "I know. I'm sure I would have felt the same. The discussion about the future of work was really optimistic for a change. I like the idea that work won't involve doing boring, repetitive tasks, as robots will do all that. Normally, you only hear negative stuff about the future.",
        },
        {
          speaker: "Young Man",
          text: "Bit too optimistic, don't you think? For example, I can't see how people are about to have more leisure time, when all the evidence shows people are spending longer than ever at work.",
        },
        {
          speaker: "Young Woman",
          text: "No — that's true. And what about lower unemployment? I'm not so sure about that.",
        },
        {
          speaker: "Young Man",
          text: "Perhaps in the long term — but not in the foreseeable future.",
        },
        {
          speaker: "Young Woman",
          text: "Mmm. And I expect most people will be expected to work until they're much older — as everyone's living much longer.",
        },
        {
          speaker: "Young Man",
          text: "That's already happening.",
        },
        {
          speaker: "Young Woman",
          text: "I enjoyed all that stuff on how technology has changed some jobs and how they're likely to change in the near future.",
        },
        {
          speaker: "Young Man",
          text: "Yeah, incredible. Like accountants. You might think all the technological innovations would have put them out of a job, but in fact there are more of them than ever. They're still really in demand and have become far more efficient.",
        },
        {
          speaker: "Young Woman",
          text: "Right. That was amazing. Twenty times more accountants in this country compared to the 19th century.",
        },
        {
          speaker: "Young Man",
          text: "I know. I'd never have thought that demand for hairdressing would have gone up so much in the last hundred years. One hairdresser for every 287 people now, compared to one for over 1,500.",
        },
        {
          speaker: "Young Woman",
          text: "Yeah because people's earning power has gone up so they can afford to spend more on personal services like that.",
        },
        {
          speaker: "Young Man",
          text: "But technology hasn't changed the actual job that much.",
        },
        {
          speaker: "Young Woman",
          text: "No, they've got hairdryers, etc. but it's one job where you don't depend on a computer ... The kind of work that administrative staff do has changed enormously, thanks to technology. Even 20 years ago there were secretaries doing dictation and typing.",
        },
        {
          speaker: "Young Man",
          text: "Yes. Really boring compared to these days, when they're given much more responsibility and higher status.",
        },
        {
          speaker: "Young Woman",
          text: "Mmm. A lot of graduates go in for this kind of work now ... I'd expected there to be a much bigger change in the number of agricultural workers in the 19th century. But the 1871 census showed that roughly 25% of the population worked on the land.",
        },
        {
          speaker: "Young Man",
          text: "Yeah, I'd have assumed it would be more than 50%. Now it's less than 0.2%.",
        },
        {
          speaker: "Young Woman",
          text: "What about care workers?",
        },
        {
          speaker: "Young Man",
          text: "They barely existed in the 19th century as people's lifespan was so much shorter. But now of course this sector will see huge growth.",
        },
        {
          speaker: "Young Woman",
          text: "Yeah — and it's hard enough to meet current demand. The future looks quite bleak for bank clerks. They've been in decline since ATMs were introduced in the eighties.",
        },
        {
          speaker: "Young Man",
          text: "And technology will certainly make most of the jobs they do now redundant, I think.",
        },
        {
          speaker: "Young Woman",
          text: "I agree, although the situation may change. It's very hard to predict what will happen.",
        },
      ],
    },
    {
      part: 4,
      title: "Space Traffic Management",
      audioStartSec: 1293,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Space Traffic Management",
          sections: [
            {
              lead: "A Space Traffic Management system",
              items: [
                {
                  kind: "text",
                  text: "is a concept similar to Air Traffic Control, but for satellites rather than planes.",
                },
                {
                  kind: "gap",
                  n: 31,
                  text: "would aim to set up legal and ____ ways of improving safety.",
                  answer: ["technical"],
                  why: "\"In order to do this, we'd need to have a set of legal measures and we'd also have to develop the technical systems to enable us to prevent such accidents.\"",
                },
                {
                  kind: "text",
                  text: "does not actually exist at present.",
                },
              ],
            },
            {
              heading: "Problems in developing effective Space Traffic Management",
              items: [
                {
                  kind: "gap",
                  n: 32,
                  text: "Satellites are now quite ____ and therefore more widespread",
                  answer: ["cheap"],
                  why: '"Well, for one thing, satellites are relatively cheap these days, compared with how they were in the past, meaning that more people can afford to put them into space."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "(e.g. there are constellations made up of ____ of satellites).",
                  answer: ["thousands"],
                  why: '"...people aren\'t just launching single satellites but whole constellations, consisting of thousands of them designed to work together."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "At present, satellites are not required to transmit information to help with their ____.",
                  answer: ["identification"],
                  why: "\"...you can launch a satellite into space and, once it's out there, it doesn't have to send back any information to Earth to allow its identification.\"",
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "There are few systems for ____ satellites.",
                  answer: ["tracking"],
                  why: '"...when it comes to the safety of satellites, at present we don\'t have anything like enough proper ways of tracking them."',
                },
                {
                  kind: "text",
                  text: "Small pieces of debris may be difficult to identify.",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "Operators may be unwilling to share details of satellites used for ____ or commercial reasons.",
                  answer: ["military"],
                  why: '"For example, a satellite may be designed for military purposes, or it may have been launched for commercial reasons..."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "It may be hard to collect details of the object's ____ at a given time.",
                  answer: ["location"],
                  why: '"Details are needed about the object itself, as well as about its location at a particular time..."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "Scientists can only make a ____ about where the satellite will go.",
                  answer: ["prediction"],
                  why: '"...so all that the scientists can do is to put forward a prediction concerning where the satellite is heading next."',
                },
              ],
            },
            {
              heading: "Solutions",
              items: [
                {
                  kind: "text",
                  text: "Common standards should be agreed on for the presentation of information.",
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "The information should be combined in one ____.",
                  answer: ["database"],
                  why: '"Then, as all this information\'s collected, it needs to be put together so it can be used, and that will involve creating a single database on which it can be entered."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "A coordinated system must be designed to create ____ in its users.",
                  answer: ["trust"],
                  why: '"...but it\'s also essential that this system is one that establishes trust in the people that use it, both nationally and at a global level."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "In today's astronomy lecture, I'm going to talk about the need for a system to manage the movement of satellites and other objects in orbit around the Earth. In other words, a Space Traffic Management system. We already have effective Air Traffic Control systems that are used internationally to ensure that planes navigate our skies safely. Well, Space Traffic Management is a similar concept, but focusing on the control of satellites.",
        },
        {
          text: "The aim of such a system would be to prevent the danger of collisions in space between the objects in orbit around the Earth. In order to do this, we'd need to have a set of legal measures and we'd also have to develop the technical systems to enable us to prevent such accidents. But unfortunately, at present we don't actually have a Space Traffic Management system that works.",
        },
        {
          text: "So why not? What are the problems in developing such a system? Well, for one thing, satellites are relatively cheap these days, compared with how they were in the past, meaning that more people can afford to put them into space. So there's a lot more of them out there, and people aren't just launching single satellites but whole constellations, consisting of thousands of them designed to work together. So space is getting more crowded every day.",
        },
        {
          text: "But in spite of this, one thing you may be surprised to learn is that you can launch a satellite into space and, once it's out there, it doesn't have to send back any information to Earth to allow its identification. So while we have international systems for ensuring we know where the planes in our skies are, and to prevent them from colliding with one another, when it comes to the safety of satellites, at present we don't have anything like enough proper ways of tracking them.",
        },
        {
          text: "And it isn't just entire satellites that we need to consider. A greater threat is the huge amount of space debris in orbit around the Earth — broken bits of satellite and junk from space stations and so on. And some of these are so small that they can be very hard to identify, but they can still be very dangerous.",
        },
        {
          text: "In addition, some operators may be unwilling to share information about the satellites they've launched. For example, a satellite may be designed for military purposes, or it may have been launched for commercial reasons, and the operators don't want competitors to have information about it.",
        },
        {
          text: "And even if the operators are willing to provide it, the information isn't easy to collect. Details are needed about the object itself, as well as about its location at a particular time — and remember that a satellite isn't very big, and it's likely to be moving at thousands of kilometres an hour. We don't have any sensors that can constantly follow something moving so fast, so all that the scientists can do is to put forward a prediction concerning where the satellite is heading next.",
        },
        {
          text: "So those are some of the problems that we're facing. Let's consider now some of the solutions that have been suggested. One key issue is the way in which information is dealt with. We need more information, but it also needs to be accessible at a global level, so we need to establish shared standards that we can all agree on for the way in which this information is presented. We already do this in other areas of science, so although this is a challenge, it's not an impossible task. Then, as all this information's collected, it needs to be put together so it can be used, and that will involve creating a single database on which it can be entered.",
        },
        {
          text: "As we continue to push forward new developments, congestion of the space environment is only going to increase. To cope with this, we need to develop a system like the one I've described to coordinate the work of the numerous spacecraft operators, but it's also essential that this system is one that establishes trust in the people that use it, both nationally and at a global level. One interesting development ...",
        },
      ],
    },
  ],
};
