import type { OfficialListening } from "../types";

export const ap4Test1Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap4-test-1.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Transport Survey",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–10",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Transport survey",
          sections: [
            {
              items: [
                {
                  kind: "text",
                  text: "Name: Sadie Jones",
                },
                {
                  kind: "text",
                  text: "Year of birth: 1991",
                },
                {
                  kind: "gap",
                  n: 1,
                  text: "Postcode: ____",
                  answer: ["DW30 7YZ", "DW307YZ"],
                  why: 'Sadie: "It\'s DW30 7YZ."',
                },
              ],
            },
            {
              heading: "Travelling by bus",
              items: [
                {
                  kind: "gap",
                  n: 2,
                  text: "Date of bus journey: ____",
                  answer: [
                    "24th April",
                    "24 April",
                    "April 24",
                    "April 24th",
                    "24th of April",
                    "24/04",
                    "24/4",
                  ],
                  why: "Man: \"It's the 24th of April, isn't it?\" — Sadie: \"Isn't it the 25th? No, actually, you're right.\"",
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "Reason for trip: shopping and visit to the ____",
                  answer: ["dentist"],
                  why: 'Sadie: "Yes. I did some shopping but the main reason I came here was to go to the dentist."',
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "Travelled by bus because cost of ____ too high",
                  answer: ["parking"],
                  why: 'Sadie: "I stopped driving in ages ago because parking was so difficult to find and it costs so much."',
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "Got on bus at ____ Street",
                  answer: ["Claxby", "claxby"],
                  why: 'Sadie: "At the bus stop on Claxby Street." — Man: "Is that C-L-A-X-B-Y?" — Sadie: "That\'s right."',
                },
                {
                  kind: "text",
                  text: "Complaints about bus service:",
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "– bus today was ____",
                  answer: ["late"],
                  why: "Sadie: \"...it's very convenient and quick when it's on time, but this morning it was late.\"",
                },
                {
                  kind: "gap",
                  n: 7,
                  text: "– frequency of buses in the ____",
                  answer: ["evening"],
                  why: "Sadie: \"...any time I've been in town in the evening — for dinner or at the cinema — I've noticed you have to wait a long time for a bus — there aren't that many.\"",
                },
              ],
            },
            {
              heading: "Travelling by car",
              items: [
                {
                  kind: "gap",
                  n: 8,
                  text: "Goes to the ____ by car",
                  answer: ["supermarket"],
                  why: 'Sadie: "Well, I have got a car but I don\'t use it that often. Mainly just to go to the supermarket."',
                },
              ],
            },
            {
              heading: "Travelling by bicycle",
              items: [
                {
                  kind: "gap",
                  n: 9,
                  text: "Dislikes travelling by bike in the city centre because of the ____",
                  answer: ["pollution"],
                  why: 'Sadie: "No — I\'m not keen on cycling there because of all the pollution."',
                },
                {
                  kind: "gap",
                  n: 10,
                  text: "Doesn't own a bike because of a lack of ____",
                  answer: ["storage"],
                  why: "Sadie: \"Well, I live in a flat — on the second floor and it doesn't have any storage — so we'd have to leave it in the hall outside the flat.\"",
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Man",
          text: "Excuse me. Would you mind if I asked you some questions? We're doing a survey on transport.",
        },
        {
          speaker: "Sadie",
          text: "Yes, that's OK.",
        },
        {
          speaker: "Man",
          text: "First of all, can I take your name?",
        },
        {
          speaker: "Sadie",
          text: "Yes. It's Sadie Jones.",
        },
        {
          speaker: "Man",
          text: "Thanks very much. And could I have your date of birth — just the year will do, actually. Is that all right?",
        },
        {
          speaker: "Sadie",
          text: "Yes, that's fine. It's 1991.",
        },
        {
          speaker: "Man",
          text: "So next your postcode, please.",
        },
        {
          speaker: "Sadie",
          text: "It's DW30 7YZ.",
        },
        {
          speaker: "Man",
          text: "Great. Thanks. Is that in Wells?",
        },
        {
          speaker: "Sadie",
          text: "No it's actually in Harborne — Wells isn't far from there, though.",
        },
        {
          speaker: "Man",
          text: "I really like that area. My grandmother lived there when I was a kid.",
        },
        {
          speaker: "Sadie",
          text: "Yes, it is nice.",
        },
        {
          speaker: "Man",
          text: "Right, so now I want to ask you some questions about how you travelled here today. Did you use public transport?",
        },
        {
          speaker: "Sadie",
          text: "Yes. I came by bus.",
        },
        {
          speaker: "Man",
          text: "OK. And that was today. It's the 24th of April, isn't it?",
        },
        {
          speaker: "Sadie",
          text: "Isn't it the 25th? No, actually, you're right.",
        },
        {
          speaker: "Man",
          text: "Ha ha. And what was the reason for your trip today? I can see you've got some shopping with you.",
        },
        {
          speaker: "Sadie",
          text: "Yes. I did some shopping but the main reason I came here was to go to the dentist.",
        },
        {
          speaker: "Man",
          text: "That's not much fun. Hope it was nothing serious.",
        },
        {
          speaker: "Sadie",
          text: "No, it was just a check-up. It's fine.",
        },
        {
          speaker: "Man",
          text: "Good. Do you normally travel by bus into the city centre?",
        },
        {
          speaker: "Sadie",
          text: "Yes. I stopped driving in ages ago because parking was so difficult to find and it costs so much.",
        },
        {
          speaker: "Man",
          text: "I see.",
        },
        {
          speaker: "Sadie",
          text: "The bus is much more convenient too. It only takes about 30 minutes.",
        },
        {
          speaker: "Man",
          text: "That's good. So where did you start your journey?",
        },
        {
          speaker: "Sadie",
          text: "At the bus stop on Claxby Street.",
        },
        {
          speaker: "Man",
          text: "Is that C-L-A-X-B-Y?",
        },
        {
          speaker: "Sadie",
          text: "That's right.",
        },
        {
          speaker: "Man",
          text: "And how satisfied with the service are you? Do you have any complaints?",
        },
        {
          speaker: "Sadie",
          text: "Well, as I said, it's very convenient and quick when it's on time, but this morning it was late. Only about 10 minutes, but still.",
        },
        {
          speaker: "Man",
          text: "Yes, I understand that's annoying. And what about the timetable? Do you have any comments about that?",
        },
        {
          speaker: "Sadie",
          text: "Mmm. I suppose I mainly use the bus during the day, but any time I've been in town in the evening — for dinner or at the cinema — I've noticed you have to wait a long time for a bus — there aren't that many.",
        },
        {
          speaker: "Man",
          text: "OK, thanks. So now I'd like to ask you about your car use.",
        },
        {
          speaker: "Sadie",
          text: "Well, I have got a car but I don't use it that often. Mainly just to go to the supermarket. But that's about it really. My husband uses it at the weekends to go to the golf club.",
        },
        {
          speaker: "Man",
          text: "And what about a bicycle?",
        },
        {
          speaker: "Sadie",
          text: "I don't actually have one at the moment.",
        },
        {
          speaker: "Man",
          text: "What about the city bikes you can rent? Do you ever use those?",
        },
        {
          speaker: "Sadie",
          text: "No — I'm not keen on cycling there because of all the pollution. But I would like to get a bike — it would be good to use it to get to work.",
        },
        {
          speaker: "Man",
          text: "So why haven't you got one now?",
        },
        {
          speaker: "Sadie",
          text: "Well, I live in a flat — on the second floor and it doesn't have any storage — so we'd have to leave it in the hall outside the flat.",
        },
        {
          speaker: "Man",
          text: "I see. OK. Well, I think that's all ...",
        },
      ],
    },
    {
      part: 2,
      title: "Becoming a Volunteer for ACE",
      audioStartSec: 431,
      groups: [
        {
          kind: "mcq",
          title: "Questions 11–13",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Becoming a volunteer for ACE",
          questions: [
            {
              n: 11,
              text: "Why does the speaker apologise about the seats?",
              options: [
                { key: "A", label: "They are too small." },
                { key: "B", label: "There are not enough of them." },
                { key: "C", label: "Some of them are very close together." },
              ],
              answer: "C",
              why: '"...we have brought in extra seats so that no one has to stand, but it does mean that the people at the back of the room may be a bit squashed."',
            },
            {
              n: 12,
              text: "What does the speaker say about the age of volunteers?",
              options: [
                { key: "A", label: "The age of volunteers is less important than other factors." },
                { key: "B", label: "Young volunteers are less reliable than older ones." },
                { key: "C", label: "Most volunteers are about 60 years old." },
              ],
              answer: "A",
              why: '"Other considerations, such as reliability, are crucial in voluntary work and age isn\'t related to these, in our experience."',
            },
            {
              n: 13,
              text: "What does the speaker say about training?",
              options: [
                { key: "A", label: "It is continuous." },
                { key: "B", label: "It is conducted by a manager." },
                { key: "C", label: "It takes place online." },
              ],
              answer: "A",
              why: "\"What's more, training doesn't end when you start working for us — it takes place before, during and after periods of work.\" It is face-to-face (not C) and often run by experienced volunteers rather than managers (not B).",
            },
          ],
        },
        {
          kind: "mcq2",
          title: "Questions 14 and 15",
          instructions: "Choose TWO letters, A–E.",
          numbers: [14, 15],
          prompt:
            "Which TWO issues does the speaker ask the audience to consider before they apply to be volunteers?",
          options: [
            { key: "A", label: "their financial situation" },
            { key: "B", label: "their level of commitment" },
            { key: "C", label: "their work experience" },
            { key: "D", label: "their ambition" },
            { key: "E", label: "their availability" },
          ],
          answers: ["B", "E"],
          why: 'The speaker highlights two things: "it is critical that you have enough hours in the day for whatever role we agree is suitable for you" (= availability, E) and "What we value is dedication... give their full energy to the work they do with us" (= commitment, B).',
        },
        {
          kind: "match",
          title: "Questions 16–20",
          instructions:
            "What does the speaker suggest would be helpful for each of the following areas of voluntary work? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.",
          boxTitle: "Helpful things volunteers might offer",
          questionsHeading: "Area of voluntary work",
          choices: [
            { key: "A", label: "experience on stage" },
            { key: "B", label: "original, new ideas" },
            { key: "C", label: "parenting skills" },
            { key: "D", label: "an understanding of food and diet" },
            { key: "E", label: "retail experience" },
            { key: "F", label: "a good memory" },
            { key: "G", label: "a good level of fitness" },
          ],
          questions: [
            {
              n: 16,
              text: "Fundraising",
              answer: "B",
              why: '"If you have the creativity to come up with an imaginative or novel way of fundraising, we\'d be delighted..."',
            },
            {
              n: 17,
              text: "Litter collection",
              answer: "G",
              why: '"...for this it\'s useful if you can walk for long periods, sometimes uphill."',
            },
            {
              n: 18,
              text: "'Playmates'",
              answer: "D",
              why: "\"You don't need to have children yourself, but it's good if you know something about nutrition and can give clear instructions.\"",
            },
            {
              n: 19,
              text: "Story club",
              answer: "A",
              why: '"...especially if you have done some acting. We put on three performances a year... and we\'re always looking for support with the theatrical side of this."',
            },
            {
              n: 20,
              text: "First aid",
              answer: "F",
              why: '"Initially, though, your priority will be to take in a lot of information and not forget any important steps or details."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Speaker",
          text: "Good evening, everyone. Let me start by welcoming you all to this talk and thanking you for taking the time to consider joining ACE voluntary organisation. ACE offers support to people and services in the local area and we're now looking for more volunteers to help us do this.",
        },
        {
          text: "By the way, I hope you're all comfortable — we have brought in extra seats so that no one has to stand, but it does mean that the people at the back of the room may be a bit squashed. We'll only be here for about half an hour so, hopefully, that's OK.",
        },
        {
          text: "One of the first questions we're often asked is how old you need to be to volunteer. Well, you can be as young as 16 or you can be 60 or over; it all depends on what type of voluntary work you want to do. Other considerations, such as reliability, are crucial in voluntary work and age isn't related to these, in our experience.",
        },
        {
          text: "Another question we get asked relates to training. Well, there's plenty of that and it's all face-to-face. What's more, training doesn't end when you start working for us — it takes place before, during and after periods of work. Often, it's run by other experienced volunteers as managers tend to prefer to get on with other things.",
        },
        {
          text: "Now, I would ask you to consider a couple of important issues before you decide to apply for voluntary work. We don't worry about why you want to be a volunteer — people have many different reasons that range from getting work experience to just doing something they've always wanted to do. But it is critical that you have enough hours in the day for whatever role we agree is suitable for you — if being a volunteer becomes stressful then it's best not to do it at all. You may think that your income is important, but we don't ask about that. It's up to you to decide if you can work without earning money. What we value is dedication. Some of our most loyal volunteers earn very little themselves but still give their full energy to the work they do with us.",
        },
        {
          text: "OK, so let's take a look at some of the work areas that we need volunteers for and the sort of things that would help you in those. You may wish simply to help us raise money. If you have the creativity to come up with an imaginative or novel way of fundraising, we'd be delighted, as standing in the local streets or shops with a collection box can be rather boring!",
        },
        {
          text: "One outdoor activity that we need volunteers for is litter collection and for this it's useful if you can walk for long periods, sometimes uphill. Some of our regular collectors are quite elderly, but very active and keen to protect the environment.",
        },
        {
          text: "If you enjoy working with children, we have three vacancies for what are called 'playmates'. These volunteers help children learn about staying healthy through a range of out-of-school activities. You don't need to have children yourself, but it's good if you know something about nutrition and can give clear instructions.",
        },
        {
          text: "If that doesn't appeal to you, maybe you would be interested in helping out at our story club for disabled children, especially if you have done some acting. We put on three performances a year based on books they have read and we're always looking for support with the theatrical side of this.",
        },
        {
          text: "The last area I'll mention today is first aid. Volunteers who join this group can end up teaching others in vulnerable groups who may be at risk of injury. Initially, though, your priority will be to take in a lot of information and not forget any important steps or details. Right, so does anyone have any questions ...",
        },
      ],
    },
    {
      part: 3,
      title: "Talk on Jobs in Fashion Design",
      audioStartSec: 829,
      groups: [
        {
          kind: "mcq",
          title: "Questions 21–26",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Talk on jobs in fashion design",
          questions: [
            {
              n: 21,
              text: "What problem did Chantal have at the start of the talk?",
              options: [
                { key: "A", label: "Her view of the speaker was blocked." },
                { key: "B", label: "She was unable to find an empty seat." },
                { key: "C", label: "The students next to her were talking." },
              ],
              answer: "A",
              why: 'Chantal: "I went early so that I\'d get a seat and not have to stand, but then this guy sat right in front of me and he was so tall!"',
            },
            {
              n: 22,
              text: "What were Hugo and Chantal surprised to hear about the job market?",
              options: [
                { key: "A", label: "It has become more competitive than it used to be." },
                { key: "B", label: "There is more variety in it than they had realised." },
                { key: "C", label: "Some areas of it are more exciting than others." },
              ],
              answer: "B",
              why: 'Hugo: "Yeah, but it looks like there\'s a whole range of ... areas of work that we hadn\'t even thought of — like fashion journalism, for instance." — Chantal: "Yeah — I wasn\'t expecting so many career options."',
            },
            {
              n: 23,
              text: "Hugo and Chantal agree that the speaker's message was",
              options: [
                { key: "A", label: "unfair to them at times." },
                { key: "B", label: "hard for them to follow." },
                { key: "C", label: "critical of the industry." },
              ],
              answer: "A",
              why: 'Chantal: "It was a bit harsh, though! We know it\'s a tough industry." — Hugo: "Yeah — and we\'re only first years, after all. We\'ve got a lot to learn."',
            },
            {
              n: 24,
              text: "What do Hugo and Chantal criticise about their school careers advice?",
              options: [
                { key: "A", label: "when they received the advice" },
                { key: "B", label: "how much advice was given" },
                { key: "C", label: "who gave the advice" },
              ],
              answer: "C",
              why: 'Hugo says they should have invited people like today\'s speaker, and Chantal agrees: "We were told about lots of different careers — just when we needed to be, but not by the experts who really know stuff."',
            },
            {
              n: 25,
              text: "When discussing their future, Hugo and Chantal disagree on",
              options: [
                { key: "A", label: "which is the best career in fashion." },
                { key: "B", label: "when to choose a career in fashion." },
                { key: "C", label: "why they would like a career in fashion." },
              ],
              answer: "B",
              why: 'Chantal wants to "keep an open mind till the end" of the course, whereas Hugo says "it\'s better to pick an area of the industry now".',
            },
            {
              n: 26,
              text: "How does Hugo feel about being an unpaid assistant?",
              options: [
                { key: "A", label: "He is realistic about the practice." },
                { key: "B", label: "He feels the practice is dishonest." },
                { key: "C", label: "He thinks others want to change the practice." },
              ],
              answer: "A",
              why: "Hugo: \"One thing's for certain, though. From what she said, we'll be unpaid assistants in the industry for quite a long time... I'm prepared for that, aren't you?\"",
            },
          ],
        },
        {
          kind: "mcq2",
          title: "Questions 27 and 28",
          instructions: "Choose TWO letters, A–E.",
          numbers: [27, 28],
          prompt: "Which TWO mistakes did the speaker admit she made in her first job?",
          options: [
            { key: "A", label: "being dishonest to her employer" },
            { key: "B", label: "paying too much attention to how she looked" },
            { key: "C", label: "expecting to become well known" },
            { key: "D", label: "trying to earn a lot of money" },
            { key: "E", label: "openly disliking her client" },
          ],
          answers: ["B", "E"],
          why: 'She admitted her client was right that "she was more interested in her own appearance than his" (B) and "she should have hidden her negative feelings about him, but she didn\'t" (E).',
        },
        {
          kind: "mcq2",
          title: "Questions 29 and 30",
          instructions: "Choose TWO letters, A–E.",
          numbers: [29, 30],
          prompt:
            "Which TWO pieces of retail information do Hugo and Chantal agree would be useful?",
          options: [
            { key: "A", label: "the reasons people return fashion items" },
            { key: "B", label: "how much time people have to shop for clothes" },
            { key: "C", label: "fashion designs people want but can't find" },
            { key: "D", label: "the best time of year for fashion buying" },
            { key: "E", label: "the most popular fashion sizes" },
          ],
          answers: ["A", "C"],
          why: 'Hugo and Chantal agree it would be useful to know "an item that no one\'s stocking but that consumers are looking for" (C) and why garments "were being returned" (A). Hugo dismisses sizes (E) as an issue for manufacturers rather than designers.',
        },
      ],
      transcript: [
        {
          speaker: "Hugo",
          text: "Hi Chantal. What did you think of the talk, then?",
        },
        {
          speaker: "Chantal",
          text: "Hi Hugo. I thought it was good once I'd moved seats.",
        },
        {
          speaker: "Hugo",
          text: "Oh — were the people beside you chatting or something?",
        },
        {
          speaker: "Chantal",
          text: "It wasn't that. I went early so that I'd get a seat and not have to stand, but then this guy sat right in front of me and he was so tall!",
        },
        {
          speaker: "Hugo",
          text: "It's hard to see through people's heads, isn't it?",
        },
        {
          speaker: "Chantal",
          text: "Impossible! Anyway, to answer your question, I thought it was really interesting, especially what the speaker said about the job market.",
        },
        {
          speaker: "Hugo",
          text: "Me too. I mean we know we're going into a really competitive field so it's obvious that we may struggle to get work.",
        },
        {
          speaker: "Chantal",
          text: "That's right — and we know we can't all have that 'dream job'.",
        },
        {
          speaker: "Hugo",
          text: "Yeah, but it looks like there's a whole range of ... areas of work that we hadn't even thought of — like fashion journalism, for instance.",
        },
        {
          speaker: "Chantal",
          text: "Yeah — I wasn't expecting so many career options.",
        },
        {
          speaker: "Hugo",
          text: "Mmm. Overall, she had quite a strong message, didn't she?",
        },
        {
          speaker: "Chantal",
          text: "She did. She kept saying things like 'I know you all think this, but ...' and then she'd tell us how it really is.",
        },
        {
          speaker: "Hugo",
          text: "Perhaps she thinks students are a bit narrow-minded about the industry.",
        },
        {
          speaker: "Chantal",
          text: "It was a bit harsh, though! We know it's a tough industry.",
        },
        {
          speaker: "Hugo",
          text: "Yeah — and we're only first years, after all. We've got a lot to learn.",
        },
        {
          speaker: "Chantal",
          text: "Exactly. Do you think our secondary-school education should have been more career-focused?",
        },
        {
          speaker: "Hugo",
          text: "Well, we had numerous talks on careers, which was good, but none of them were very inspiring. They could have asked more people like today's speaker to talk to us.",
        },
        {
          speaker: "Chantal",
          text: "I agree. We were told about lots of different careers — just when we needed to be, but not by the experts who really know stuff.",
        },
        {
          speaker: "Hugo",
          text: "So did today's talk influence your thoughts on what career you'd like to take up in the future?",
        },
        {
          speaker: "Chantal",
          text: "Well, I promised myself that I'd go through this course and keep an open mind till the end.",
        },
        {
          speaker: "Hugo",
          text: "But I think it's better to pick an area of the industry now and then aim to get better and better at it.",
        },
        {
          speaker: "Chantal",
          text: "Well, I think we'll just have to differ on that issue!",
        },
        {
          speaker: "Hugo",
          text: "One thing's for certain, though. From what she said, we'll be unpaid assistants in the industry for quite a long time.",
        },
        {
          speaker: "Chantal",
          text: "Mmm.",
        },
        {
          speaker: "Hugo",
          text: "I'm prepared for that, aren't you?",
        },
        {
          speaker: "Chantal",
          text: "Actually, I'm not going to accept that view.",
        },
        {
          speaker: "Hugo",
          text: "Really? But she knows it's the case — and everyone else says the same.",
        },
        {
          speaker: "Chantal",
          text: "That doesn't mean it has to be true for me.",
        },
        {
          speaker: "Hugo",
          text: "OK. Well — I hope you're right!",
        },
        {
          speaker: "Chantal",
          text: "I thought the speaker's account of her first job was fascinating.",
        },
        {
          speaker: "Hugo",
          text: "Yeah — she admitted she was lucky to get work being a personal dresser for a musician. She didn't even apply for the job and there she was getting paid to choose all his clothes.",
        },
        {
          speaker: "Chantal",
          text: "It must have felt amazing — though she said all she was looking for back then was experience, not financial reward.",
        },
        {
          speaker: "Hugo",
          text: "Mmm. And then he was so mean, telling her she was more interested in her own appearance than his!",
        },
        {
          speaker: "Chantal",
          text: "But — she did realise he was right about that, which really made me think. I'm always considering my own clothes but now I can see you should be focusing on your client!",
        },
        {
          speaker: "Hugo",
          text: "She obviously regretted losing the job.",
        },
        {
          speaker: "Chantal",
          text: "Well, as she said, she should have hidden her negative feelings about him, but she didn't.",
        },
        {
          speaker: "Hugo",
          text: "It was really brave the way she picked herself up and took that job in retail. Fancy working in a shop after that!",
        },
        {
          speaker: "Chantal",
          text: "Yeah — well, she recommended we all do it at some point. I guess as a designer you'd get to find out some useful information, like how big or small the average shopper is.",
        },
        {
          speaker: "Hugo",
          text: "I think that's an issue for manufacturers, not designers. However, it would be useful to know if there's a gap in the market — you know, an item that no one's stocking but that consumers are looking for.",
        },
        {
          speaker: "Chantal",
          text: "Yeah, people don't give up searching. They also take things back to the store if they aren't right.",
        },
        {
          speaker: "Hugo",
          text: "Yeah. Imagine you worked in an expensive shop and you found out the garments sold there were being returned because they ... fell apart in the wash!",
        },
        {
          speaker: "Chantal",
          text: "Yeah, it would be good to know that kind of thing.",
        },
        {
          speaker: "Hugo",
          text: "Yeah.",
        },
      ],
    },
    {
      part: 4,
      title: "Elephant Translocation",
      audioStartSec: 1230,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Elephant translocation",
          sections: [
            {
              heading: "Reasons for overpopulation at Majete National Park",
              items: [
                {
                  kind: "text",
                  text: "strict enforcement of anti-poaching laws",
                },
                {
                  kind: "text",
                  text: "successful breeding",
                },
              ],
            },
            {
              heading: "Problems caused by elephant overpopulation",
              items: [
                {
                  kind: "text",
                  text: "greater competition, causing hunger for elephants",
                },
                {
                  kind: "gap",
                  n: 31,
                  text: "damage to ____ in the park",
                  answer: ["fences"],
                  why: '"Elephants were routinely knocking down fences around the park, which then had to be repaired at a significant cost."',
                },
              ],
            },
            {
              heading: "The translocation process",
              items: [
                {
                  kind: "gap",
                  n: 32,
                  text: "a suitable group of elephants from the same ____ was selected",
                  answer: ["family"],
                  why: '"Elephants were moved in groups of between eight and twenty, all belonging to one family."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "vets and park staff made use of ____ to help guide the elephants into an open plain",
                  answer: ["helicopters"],
                  why: '"A team of vets and park rangers flew over the park in helicopters and targeted a group, which were rounded up and directed to a designated open plain."',
                },
                {
                  kind: "text",
                  text: "elephants were immobilised with tranquilisers",
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "– this process had to be completed quickly to reduce ____",
                  answer: ["stress"],
                  why: '"This also had to be done as quickly as possible so as to minimise the stress caused."',
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "– elephants had to be turned on their ____ to avoid damage to their lungs",
                  answer: ["sides"],
                  why: '"To avoid the risk of suffocation, the team had to make sure none of the elephants were lying on their chests because their lungs could be crushed in this position. So all the elephants had to be placed on their sides."',
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "– elephants' ____ had to be monitored constantly",
                  answer: ["breathing"],
                  why: '"It was very important to keep an eye on their breathing — if there were fewer than six breaths per minute, the elephant would need urgent medical attention."',
                },
                {
                  kind: "text",
                  text: "– tracking devices were fitted to the matriarchs",
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "– data including the size of their tusks and ____ was taken",
                  answer: ["feet"],
                  why: '"Measurements were taken of each elephant\'s tusks... and also of their feet."',
                },
                {
                  kind: "text",
                  text: "elephants were taken by truck to their new reserve",
                },
              ],
            },
            {
              heading: "Advantages of translocation at Nkhotakota Wildlife Park",
              items: [
                {
                  kind: "gap",
                  n: 38,
                  text: "____ opportunities",
                  answer: ["employment"],
                  why: '"Employment prospects have improved enormously, contributing to rising living standards for the whole community."',
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "a reduction in the number of poachers and ____",
                  answer: ["weapons"],
                  why: '"In fact, many of them volunteered to give up their weapons, as they were no longer of any use to them."',
                },
                {
                  kind: "text",
                  text: "an example of conservation that other parks can follow",
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "an increase in ____ as a contributor to GDP",
                  answer: ["tourism"],
                  why: '"All this has been a big draw for tourism, which contributes five times more than the illegal wildlife trade to GDP..."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Speaker",
          text: "For my presentation today I want to tell you about how groups of elephants have been moved and settled in new reserves. This is known as translocation and has been carried out in Malawi in Africa in recent years. The reason this is being done is because of overpopulation of elephants in some areas.",
        },
        {
          text: "Overpopulation is a good problem to have and not one we tend to hear about very often. In Malawi's Majete National Park the elephant population had been wiped out by poachers, who killed the elephants for their ivory. But in 2003, the park was restocked and effective law enforcement was introduced. Since then, not a single elephant has been poached. In this safe environment, the elephant population boomed. Breeding went so well that there were more elephants than the park could support.",
        },
        {
          text: "This led to a number of problems. Firstly, there was more competition for food, which meant that some elephants were suffering from hunger. As there was a limit to the amount of food in the national park, some elephants began looking further afield. Elephants were routinely knocking down fences around the park, which then had to be repaired at a significant cost.",
        },
        {
          text: "To solve this problem, the decision was made to move dozens of elephants from Majete National Park to Nkhotakota Wildlife Park, where there were no elephants. But, obviously, attempting to move significant numbers of elephants to a new home 300 kilometres away is quite a challenge.",
        },
        {
          text: "So how did this translocation process work in practice? Elephants were moved in groups of between eight and twenty, all belonging to one family. Because relationships are very important to elephants, they all had to be moved at the same time. A team of vets and park rangers flew over the park in helicopters and targeted a group, which were rounded up and directed to a designated open plain.",
        },
        {
          text: "The vets then used darts to immobilise the elephants — this was a tricky manoeuvre, as they not only had to select the right dose of tranquiliser for different-sized elephants but they had to dart the elephants as they were running around. This also had to be done as quickly as possible so as to minimise the stress caused. As soon as the elephants began to flop onto the ground, the team moved in to take care of them.",
        },
        {
          text: "To avoid the risk of suffocation, the team had to make sure none of the elephants were lying on their chests because their lungs could be crushed in this position. So all the elephants had to be placed on their sides. One person stayed with each elephant while they waited for the vets to do checks. It was very important to keep an eye on their breathing — if there were fewer than six breaths per minute, the elephant would need urgent medical attention. Collars were fitted to the matriarch in each group so their movements could be tracked in their new home. Measurements were taken of each elephant's tusks — elephants with large tusks would be at greater risk from poachers — and also of their feet. The elephants were then taken to a recovery area before being loaded onto trucks and transported to their new home.",
        },
        {
          text: "The elephants translocated to Nkhotakota settled in very well and the project has generally been accepted to have been a huge success — and not just for the elephants. Employment prospects have improved enormously, contributing to rising living standards for the whole community. Poaching is no longer an issue, as former poachers are able to find more reliable sources of income. In fact, many of them volunteered to give up their weapons, as they were no longer of any use to them.",
        },
        {
          text: "More than two dozen elephants have been born at Nkhotakota since relocation. With an area of more than 1,800 square kilometres, there's plenty of space for the elephant population to continue to grow. Their presence is also helping to rebalance Nkhotakota's damaged ecosystem and providing a sustainable conservation model, which could be replicated in other parks. All this has been a big draw for tourism, which contributes five times more than the illegal wildlife trade to GDP, and this is mainly because of the elephants. There's also been a dramatic rise in interest ...",
        },
      ],
    },
  ],
};
