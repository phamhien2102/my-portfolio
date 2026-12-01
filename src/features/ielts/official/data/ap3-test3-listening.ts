import type { OfficialListening } from "../types";

export const ap3Test3Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap3-test-3.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Local Food Shops",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–6",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Local food shops",
          sections: [
            {
              heading: "Where to go",
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "Kite Place – near the ____",
                  answer: ["harbour", "harbor"],
                  why: 'Leon: "Well, there are plenty of places to buy food in Kite Place — it\'s the area by the harbour."',
                },
              ],
            },
            {
              heading: "Fish market",
              items: [
                {
                  kind: "gap",
                  n: 2,
                  text: "cross the ____ and turn right",
                  answer: ["bridge"],
                  why: "Leon: \"It's at the far end of Kite Place, so you have to go over the bridge and then it's on the right.\"",
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "best to go before ____ pm, earlier than closing time",
                  answer: [
                    "3.30",
                    "3:30",
                    "three thirty",
                    "half 3",
                    "half three",
                    "half past 3",
                    "half past three",
                  ],
                  why: "Leon: \"It doesn't close until four, but I'd recommend going earlier than that... As long as you get there by 3.30, you should be fine.\"",
                },
              ],
            },
            {
              heading: "Organic shop",
              items: [
                {
                  kind: "gap",
                  n: 4,
                  text: "called '____'",
                  answer: ["Rose", "rose"],
                  why: "Leon: \"Now what's it called ... it's the name of a flower. I know, it's 'Rose'.\"",
                },
                {
                  kind: "text",
                  text: "below a restaurant in the large, grey building",
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "look for the large ____ outside",
                  answer: ["sign"],
                  why: "Leon: \"You can't miss it — there's also a big sign on the pavement so you can look for that.\"",
                },
              ],
            },
            {
              heading: "Supermarket",
              items: [
                {
                  kind: "gap",
                  n: 6,
                  text: "take a ____ minibus, number 289",
                  answer: ["purple"],
                  why: "Leon: \"...there's a minibus that goes to the supermarket if you need it. It's purple and the number is 289.\"",
                },
              ],
            },
          ],
        },
        {
          kind: "table",
          title: "Questions 7–10",
          instructions: "Complete the table below.",
          limit: "ONE WORD ONLY",
          caption: "Shopping",
          columns: ["Shop", "To buy", "Other ideas"],
          rows: [
            ["Fish market", "a dozen prawns", "a handful of {{7}} (type of seaweed)"],
            ["Organic shop", "beans and a {{8}} for dessert", "spices and {{9}}"],
            ["Bakery", "a brown loaf", "a {{10}} tart"],
          ],
          gaps: [
            {
              n: 7,
              answer: ["samphire"],
              why: "Leon: \"Have you ever tried samphire? ... It's a type of seaweed... It's S-A-M-P-H-I-R-E.\"",
            },
            {
              n: 8,
              answer: ["melon"],
              why: "Shannon: \"I'd prefer a melon — it's bigger too.\"",
            },
            {
              n: 9,
              answer: ["coconut"],
              why: 'Leon: "The owner also sells a lot of spices there that you can put in a curry, and things like coconut."',
            },
            {
              n: 10,
              answer: ["strawberry"],
              why: 'Leon: "...they have a whole range of tarts and the best are the strawberry ones."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Leon",
          text: "Hi Shannon — how are you settling into your new flat?",
        },
        {
          speaker: "Shannon",
          text: "Really well, thanks.",
        },
        {
          speaker: "Leon",
          text: "You look like you're going shopping.",
        },
        {
          speaker: "Shannon",
          text: "Yes, I am. My cousins are coming to stay for a couple of days, and I have to cook for them.",
        },
        {
          speaker: "Leon",
          text: "Well, there are plenty of places to buy food in Kite Place — it's the area by the harbour.",
        },
        {
          speaker: "Shannon",
          text: "Oh, OK, I'll find that on the map. Thanks.",
        },
        {
          speaker: "Leon",
          text: "What sort of food do you need to get?",
        },
        {
          speaker: "Shannon",
          text: "Well, neither of them eats meat but they both like fish.",
        },
        {
          speaker: "Leon",
          text: "Well, there's a really good fish market there.",
        },
        {
          speaker: "Shannon",
          text: "Oh great — where is it exactly?",
        },
        {
          speaker: "Leon",
          text: "It's at the far end of Kite Place, so you have to go over the bridge and then it's on the right.",
        },
        {
          speaker: "Shannon",
          text: "OK — is it open all day?",
        },
        {
          speaker: "Leon",
          text: "It doesn't close until four, but I'd recommend going earlier than that — it does run out of some things.",
        },
        {
          speaker: "Shannon",
          text: "Oh, I don't want that to happen.",
        },
        {
          speaker: "Leon",
          text: "As long as you get there by 3.30, you should be fine. It's only 11 now, so plenty of time.",
        },
        {
          speaker: "Shannon",
          text: "Right.",
        },
        {
          speaker: "Leon",
          text: "Do you need to buy vegetables too?",
        },
        {
          speaker: "Shannon",
          text: "I do, and I want to avoid all the plastic packaging in the supermarket!",
        },
        {
          speaker: "Leon",
          text: "Well, there's a really nice organic shop there. Now what's it called ... it's the name of a flower. I know, it's 'Rose'.",
        },
        {
          speaker: "Shannon",
          text: "That's a nice name.",
        },
        {
          speaker: "Leon",
          text: "Yeah — it sells vegetables and quite a lot of other stuff.",
        },
        {
          speaker: "Shannon",
          text: "And where's that?",
        },
        {
          speaker: "Leon",
          text: "Well, as you reach the market, you'll see a big grey building on your left — I think it used to be a warehouse. Anyway, now it's a restaurant upstairs, but the ground floor has two shops either side of the entrance and it's the one on the left.",
        },
        {
          speaker: "Shannon",
          text: "That's easy enough.",
        },
        {
          speaker: "Leon",
          text: "You can't miss it — there's also a big sign on the pavement so you can look for that.",
        },
        {
          speaker: "Shannon",
          text: "Fine! I guess if I need anything else, I'll have to go to the supermarket.",
        },
        {
          speaker: "Leon",
          text: "Yeah — you should be able to get everything you need, but there's a minibus that goes to the supermarket if you need it. It's purple and the number is 289.",
        },
        {
          speaker: "Shannon",
          text: "Thanks, that's great.",
        },
        {
          speaker: "Leon",
          text: "So what do you need to get at the fish market? The salmon is always very good and the shellfish.",
        },
        {
          speaker: "Shannon",
          text: "I'm going to make a curry, I think, and I need about 12 prawns for that.",
        },
        {
          speaker: "Leon",
          text: "They'll have plenty of those.",
        },
        {
          speaker: "Shannon",
          text: "OK.",
        },
        {
          speaker: "Leon",
          text: "Have you ever tried samphire?",
        },
        {
          speaker: "Shannon",
          text: "No — what's that?",
        },
        {
          speaker: "Leon",
          text: "It's a type of seaweed. I just ask for a handful and you fry it in butter. It's delicious!",
        },
        {
          speaker: "Shannon",
          text: "Oh, I might try that — how do you spell it?",
        },
        {
          speaker: "Leon",
          text: "It's S-A-M-P-H-I-R-E.",
        },
        {
          speaker: "Shannon",
          text: "Great — it's always good to try something different.",
        },
        {
          speaker: "Leon",
          text: "Yeah.",
        },
        {
          speaker: "Shannon",
          text: "I'll see what beans they have in the organic shop and I think I'll get something for dessert there.",
        },
        {
          speaker: "Leon",
          text: "How about a mango?",
        },
        {
          speaker: "Shannon",
          text: "I'm not sure — they're not always ripe. I'd prefer a melon — it's bigger too.",
        },
        {
          speaker: "Leon",
          text: "Good idea. The owner also sells a lot of spices there that you can put in a curry, and things like coconut.",
        },
        {
          speaker: "Shannon",
          text: "Oh, that's very helpful. I'll have a look.",
        },
        {
          speaker: "Leon",
          text: "No problem.",
        },
        {
          speaker: "Shannon",
          text: "I know bread doesn't really go with curry but I always like to have some in case.",
        },
        {
          speaker: "Leon",
          text: "As I said — all the bread is home-made and there's lots of variety. I like the brown bread myself.",
        },
        {
          speaker: "Shannon",
          text: "Mm, sounds good.",
        },
        {
          speaker: "Leon",
          text: "They sell other things there too.",
        },
        {
          speaker: "Shannon",
          text: "Like cakes? I love chocolate cake.",
        },
        {
          speaker: "Leon",
          text: "Well — not that, but they have a whole range of tarts and the best are the strawberry ones.",
        },
        {
          speaker: "Shannon",
          text: "Perfect — hopefully I won't even have to go to the supermarket!",
        },
      ],
    },
    {
      part: 2,
      title: "Children's Book Festival",
      audioStartSec: 396,
      groups: [
        {
          kind: "match",
          title: "Questions 11–16",
          instructions:
            "What information is given about each of the following festival workshops? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 11–16.",
          boxTitle: "Information",
          questionsHeading: "Festival workshops",
          choices: [
            { key: "A", label: "involves painting and drawing" },
            { key: "B", label: "will be led by a prize-winning author" },
            { key: "C", label: "is aimed at children with a disability" },
            { key: "D", label: "involves a drama activity" },
            { key: "E", label: "focuses on new relationships" },
            { key: "F", label: "is aimed at a specific age group" },
            { key: "G", label: "explores an unhappy feeling" },
            { key: "H", label: "raises awareness of a particular culture" },
          ],
          questions: [
            {
              n: 11,
              text: "Superheroes",
              answer: "C",
              why: 'Jenny: "This is a chance for deaf children to share their reading experiences with author Madeleine Gordon, who is herself hearing impaired."',
            },
            {
              n: 12,
              text: "Just do it",
              answer: "D",
              why: 'Jenny: "He\'ll take participants on a magical journey to faraway lands with an opportunity for aspiring actors to do some role play."',
            },
            {
              n: 13,
              text: "Count on me",
              answer: "F",
              why: "Jenny: \"'Count on me' is an inspiring and entertaining look at the issues of friendship for 13–14-year-olds.\"",
            },
            {
              n: 14,
              text: "Speak up",
              answer: "G",
              why: 'Jenny: "This is a creative writing workshop encouraging children to describe situations where young people experience loneliness."',
            },
            {
              n: 15,
              text: "Jump for joy",
              answer: "B",
              why: "Jenny: \"...by Nina Karan... It recently received the gold medal at the Waterford Awards. Nina will get children to celebrate the word 'joy'...\"",
            },
            {
              n: 16,
              text: "Sticks and stones",
              answer: "H",
              why: 'Jenny: "...about a community who organise an African-Caribbean festival to help local children learn about their Jamaican roots."',
            },
          ],
        },
        {
          kind: "mcq2",
          title: "Questions 17 and 18",
          instructions: "Choose TWO letters, A–E.",
          numbers: [17, 18],
          prompt: "Which TWO reasons does the speaker give for recommending Alive and Kicking?",
          options: [
            { key: "A", label: "It will appeal to both boys and girls." },
            { key: "B", label: "The author is well known." },
            { key: "C", label: "It has colourful illustrations." },
            { key: "D", label: "It is funny." },
            { key: "E", label: "It deals with an important topic." },
          ],
          answers: ["D", "E"],
          why: 'Jenny explains that it "deals with the serious issue of immigration" (E) and "actually made me cry with laughter" (D). The author is unknown as it is her first book (not B) and the illustrations are black-and-white stick drawings (not C).',
        },
        {
          kind: "mcq2",
          title: "Questions 19 and 20",
          instructions: "Choose TWO letters, A–E.",
          numbers: [19, 20],
          prompt: "Which TWO pieces of advice does the speaker give to parents about reading?",
          options: [
            { key: "A", label: "Encourage children to write down new vocabulary." },
            { key: "B", label: "Allow children to listen to audio books." },
            { key: "C", label: "Get recommendations from librarians." },
            { key: "D", label: "Give children a choice about what they read." },
            {
              key: "E",
              label: "Only read aloud to children until they can read independently.",
            },
          ],
          answers: ["B", "C"],
          why: 'Jenny advises: "If you don\'t have time for this, then let them listen to audio books" (B) and "You can introduce new authors and genres to them. Librarians should be able to help you with this" (C). She says giving up reading aloud once children can read independently is a mistake (not E).',
        },
      ],
      transcript: [
        {
          speaker: "Presenter",
          text: "The children's book festival is coming up again soon and here to tell us all about it is the festival's organiser, Jenny Morgan. So tell us what we can expect this year, Jenny.",
        },
        {
          speaker: "Jenny",
          text: "Well, as usual we've got five days of action-packed exciting events for children, with writers coming from all over the country getting involved. Just to give you an idea of what's on offer in the workshops, first of all, there's a very special event called Superheroes. This is a chance for deaf children to share their reading experiences with author Madeleine Gordon, who is herself hearing impaired.",
        },
        {
          speaker: "Jenny",
          text: "'Just do it' is a practical workshop led by the well-known illustrator Mark Keane. He'll take participants on a magical journey to faraway lands with an opportunity for aspiring actors to do some role play.",
        },
        {
          speaker: "Jenny",
          text: "'Count on me' is an inspiring and entertaining look at the issues of friendship for 13–14-year-olds. It looks at some of the friendships described in popular books and asks participants to compare these with their own experiences.",
        },
        {
          speaker: "Jenny",
          text: "'Speak up' is part of a series of workshops on the subject of mental health. This is a creative writing workshop encouraging children to describe situations where young people experience loneliness. A recent survey revealed that children can be lonely even when they're at home with their families.",
        },
        {
          speaker: "Jenny",
          text: "'Jump for joy', as many of you will know, is the heart-warming, best-selling story by Nina Karan about a young girl's trip to visit her relatives in India. It recently received the gold medal at the Waterford Awards. Nina will get children to celebrate the word 'joy' by writing a poem.",
        },
        {
          speaker: "Jenny",
          text: "'Sticks and stones' is the beautifully illustrated picture book for young readers about a community who organise an African-Caribbean festival to help local children learn about their Jamaican roots. This will be a musical event where children will have the chance to play steel drums. This is bound to be very popular, so please book as soon as possible.",
        },
        {
          speaker: "Presenter",
          text: "Thanks Jenny. That all sounds really interesting. I'm just wondering if you have a favourite book you could recommend for our readers?",
        },
        {
          speaker: "Jenny",
          text: "It's hard to choose, but Alive and Kicking is definitely worth mentioning. You won't have heard of the writer as it's her first book — which is really impressive. It's basically the teenage diary of a boy from Somalia who comes to live in the UK. It deals with the serious issue of immigration and all the challenges the boy has to face at school and with the language barrier, etc. Usually, books like this are quite sad, but this one actually made me cry with laughter. On each page, there are simple but hilarious black and white stick drawings of the boy with his friends and teachers. At the end of each diary entry, there are new English words the boy learns each day, which may help develop some children's vocabulary.",
        },
        {
          speaker: "Presenter",
          text: "I think my kids would enjoy that. What about any advice for parents on how to encourage their children to read more?",
        },
        {
          speaker: "Jenny",
          text: "Well, this is something I get asked about a lot. There are so many distractions for kids these days that it can be hard to find time for reading. One thing I'd say is to make time to sit down with your child and share books with them. A lot of parents give up reading aloud to their children as soon as they learn to read independently, but this is a mistake. It's good to read more advanced books to them as it helps to develop their vocabulary. If you don't have time for this, then let them listen to audio books. Often, they'll want to read books they've listened to for themselves. I think it's a good idea to make a mental note of the type of books your child is reading — often they just read the same genre all the time, which can get a bit boring. You can introduce new authors and genres to them. Librarians should be able to help you with this.",
        },
        {
          speaker: "Presenter",
          text: "Well Jenny, I think that's really useful ...",
        },
      ],
    },
    {
      part: 3,
      title: "Science Experiment for Year 12 Students",
      audioStartSec: 768,
      groups: [
        {
          kind: "mcq",
          title: "Questions 21–25",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Science experiment for Year 12 students",
          questions: [
            {
              n: 21,
              text: "How does Clare feel about the students in her Year 12 science class?",
              options: [
                { key: "A", label: "worried that they are not making progress" },
                { key: "B", label: "challenged by their poor behaviour in class" },
                { key: "C", label: "frustrated at their lack of interest in the subject" },
              ],
              answer: "C",
              why: "Clare: \"Well, I don't have discipline problems as such. It's just that they don't seem to think that science has anything to do with their lives. It's depressing... there's no real engagement.\"",
            },
            {
              n: 22,
              text: "How does Jake react to Clare's suggestion about an experiment based on children's diet?",
              options: [
                { key: "A", label: "He is concerned that the results might not be meaningful." },
                { key: "B", label: "He feels some of the data might be difficult to obtain." },
                { key: "C", label: "He suspects that the conclusions might be upsetting." },
              ],
              answer: "B",
              why: "Jake: \"...you'd also need to have access to the children's medical records and I don't think people would be happy about that; confidentiality would be an issue. If you could get the right data, the conclusions might be significant, but I suspect it's not going to be easy.\"",
            },
            {
              n: 23,
              text: "What problem do they agree may be involved in an experiment involving animals?",
              options: [
                { key: "A", label: "Any results may not apply to humans." },
                { key: "B", label: "It may be complicated to get permission." },
                { key: "C", label: "Students may not be happy about animal experiments." },
              ],
              answer: "A",
              why: 'Clare: "But if we found out that, say, a particular diet affects the health of animals, the same thing wouldn\'t necessarily be true for people, would it?" — Jake: "No that\'s true, but the findings for any experiment are going to be limited."',
            },
            {
              n: 24,
              text: "What question do they decide the experiment should address?",
              options: [
                { key: "A", label: "Are mice capable of controlling their food intake?" },
                { key: "B", label: "Does an increase in sugar lead to health problems?" },
                { key: "C", label: "How much do supplements of different kinds affect health?" },
              ],
              answer: "A",
              why: 'Clare: "In fact, maybe the focus could be on whether mice can control their own diet." — Jake: "So, what happens when they have access to more sugar, that they don\'t really need?" — Clare: "Exactly."',
            },
            {
              n: 25,
              text: "Clare might also consider doing another experiment involving",
              options: [
                { key: "A", label: "other types of food supplement." },
                { key: "B", label: "different genetic strains of mice." },
                { key: "C", label: "varying amounts of exercise." },
              ],
              answer: "C",
              why: 'Jake suggests giving some mice a running wheel while others sit around, and Clare responds: "But I think your idea would be more interesting, I might think about that some more."',
            },
          ],
        },
        {
          kind: "summary",
          title: "Questions 26–30",
          instructions:
            "Complete the flowchart below. Choose FIVE answers from the box and write the correct letter, A–H, next to Questions 26–30.",
          heading: "Experiment procedure",
          paragraphs: [
            "Choose mice which are all the same {{26}}.\n↓\nDivide the mice into two groups, each with a different {{27}}.\n↓\nPut each group in a separate cage.\nFeed group A commercial mouse food.\n↓\nFeed group B the same, but also sugar contained in {{28}}.\n↓\nTake measurements using an electronic scale.\nPlace them in a weighing chamber to prevent {{29}}.\n↓\nDo all necessary {{30}}.",
          ],
          choices: [
            { key: "A", label: "size" },
            { key: "B", label: "escape" },
            { key: "C", label: "age" },
            { key: "D", label: "water" },
            { key: "E", label: "cereal" },
            { key: "F", label: "calculations" },
            { key: "G", label: "changes" },
            { key: "H", label: "colour" },
          ],
          gaps: [
            {
              n: 26,
              answer: ["C"],
              why: 'Jake: "I\'d say about 12. And all young ones, not a mixture of old and young" (= age, C).',
            },
            {
              n: 27,
              answer: ["H"],
              why: 'Clare asks how to tell the two groups apart; Jake replies: "You could use food colouring, that wouldn\'t hurt them" (= colour, H).',
            },
            {
              n: 28,
              answer: ["E"],
              why: 'Jake: "Would you just give them straight sugar?" — Clare: "It might be better to give them something like cereal with it" (= cereal, E).',
            },
            {
              n: 29,
              answer: ["B"],
              why: 'Jake: "So you need something called a weighing chamber to stop the mice from running away" (= escape, B).',
            },
            {
              n: 30,
              answer: ["F"],
              why: 'Clare: "So once we\'ve measured the weight gain of each mouse we can work out the average for each group, as well as the standard deviation" (= calculations, F).',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Clare",
          text: "Hi Jake. How are you getting on with the practical teaching?",
        },
        {
          speaker: "Jake",
          text: "It's harder than I expected, but I've got some great classes. How about you?",
        },
        {
          speaker: "Clare",
          text: "Not brilliant. I'm really struggling with my Year 12 science class.",
        },
        {
          speaker: "Jake",
          text: "Are they hard to control?",
        },
        {
          speaker: "Clare",
          text: "Well, I don't have discipline problems as such. It's just that they don't seem to think that science has anything to do with their lives. It's depressing. They listen to what I say, and I gave them a test last week and the results weren't too bad, but there's no real engagement.",
        },
        {
          speaker: "Jake",
          text: "Right.",
        },
        {
          speaker: "Clare",
          text: "And as part of my teaching practice, I have to design an experiment for them to do. I was wondering about something on the children's diets ... you know, asking them to record what they eat and maybe linking it to their state of health.",
        },
        {
          speaker: "Jake",
          text: "Mmm. Let's think. So your methodology would involve the children recording what they eat. OK, but you'd also need to have access to the children's medical records and I don't think people would be happy about that; confidentiality would be an issue. If you could get the right data, the conclusions might be significant, but I suspect it's not going to be easy.",
        },
        {
          speaker: "Clare",
          text: "Right.",
        },
        {
          speaker: "Jake",
          text: "Have you thought about doing an experiment using animals?",
        },
        {
          speaker: "Clare",
          text: "Wouldn't that be upsetting for the children?",
        },
        {
          speaker: "Jake",
          text: "Well, the animals don't have to be harmed in any way. It could just be an experiment where they're given a certain diet and the effects are observed.",
        },
        {
          speaker: "Clare",
          text: "Would I have to get permission to use animals?",
        },
        {
          speaker: "Jake",
          text: "Yes, you'd have to submit an outline of the experiment and fill in a form, but it's quite straightforward.",
        },
        {
          speaker: "Clare",
          text: "But if we found out that, say, a particular diet affects the health of animals, the same thing wouldn't necessarily be true for people, would it?",
        },
        {
          speaker: "Jake",
          text: "No that's true, but the findings for any experiment are going to be limited. It's inevitable.",
        },
        {
          speaker: "Clare",
          text: "I suppose so. So what animals could I use to investigate the effects of diet? Mice?",
        },
        {
          speaker: "Jake",
          text: "Yes. You'd need experimental mice — ones that have been specially bred for experiments. OK, so what will your experiment be investigating exactly?",
        },
        {
          speaker: "Clare",
          text: "Well, something to do with nutrition. So maybe we could look at food supplements ... things like extra iron and extra protein, and their impact on health.",
        },
        {
          speaker: "Jake",
          text: "Mmm. That might be rather broad. Maybe just look at the effects of one supplement, like sugar, on the health of the mice?",
        },
        {
          speaker: "Clare",
          text: "In fact, maybe the focus could be on whether mice can control their own diet.",
        },
        {
          speaker: "Jake",
          text: "So, what happens when they have access to more sugar, that they don't really need?",
        },
        {
          speaker: "Clare",
          text: "Exactly. Do they eat it or do they decide to leave it?",
        },
        {
          speaker: "Jake",
          text: "Great. Then later on, you could do a follow-up experiment adding another variable. Like, you could give some of the mice the chance to be more active, running on a wheel or something, and the others just sit around and don't do much.",
        },
        {
          speaker: "Clare",
          text: "Or I could repeat the experiment but change the type of food I provided ... or use mice with a different genetic structure. But I think your idea would be more interesting, I might think about that some more. So can I talk through a possible procedure for the experiment where mice are given a sugar supplement?",
        },
        {
          speaker: "Jake",
          text: "Sure. I did a similar experiment in college actually.",
        },
        {
          speaker: "Clare",
          text: "Great. So how many mice would I need?",
        },
        {
          speaker: "Jake",
          text: "I'd say about 12. And all young ones, not a mixture of old and young.",
        },
        {
          speaker: "Clare",
          text: "OK. And I'd need two groups of equal sizes, so six in each group. And how would I tell them apart? I suppose I could put some sort of tag on one group ... or just mark them in some way?",
        },
        {
          speaker: "Jake",
          text: "You could use food colouring, that wouldn't hurt them.",
        },
        {
          speaker: "Clare",
          text: "Perfect. Then each group would go into a separate cage, and one group, let's call them group A, would be the control group. So they'd just have ordinary mouse food. I suppose you can buy that?",
        },
        {
          speaker: "Jake",
          text: "Yes, it comes in dry pellets.",
        },
        {
          speaker: "Clare",
          text: "And the other group would have the same as the first group, but they'd also have the extra sugar.",
        },
        {
          speaker: "Jake",
          text: "Would you just give them straight sugar?",
        },
        {
          speaker: "Clare",
          text: "It might be better to give them something like cereal with it.",
        },
        {
          speaker: "Jake",
          text: "Mmm. Then you'd need to weigh the mice, I should think once a week. And you'd need an electronic balance.",
        },
        {
          speaker: "Clare",
          text: "But we can't hold them on the balance, or it'd affect the reading.",
        },
        {
          speaker: "Jake",
          text: "Exactly. So you need something called a weighing chamber to stop the mice from running away. It sounds complicated, but actually you can just use a plastic box with holes in the top.",
        },
        {
          speaker: "Clare",
          text: "OK. So once we've measured the weight gain of each mouse we can work out the average for each group, as well as the standard deviation. And then see where we go from there. That sounds cool, I think the students will enjoy it.",
        },
      ],
    },
    {
      part: 4,
      title: "Microplastics",
      audioStartSec: 1190,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Microplastics",
          sections: [
            {
              heading: "Where microplastics come from",
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "fibres from some ____ during washing",
                  answer: ["clothing"],
                  why: '"Threads and microfibres detach from synthetic clothing every time they\'re put in a washing machine..."',
                },
                {
                  kind: "text",
                  text: "the breakdown of large pieces of plastic",
                },
                {
                  kind: "text",
                  text: "waste from industry",
                },
                {
                  kind: "text",
                  text: "the action of vehicle tyres on roads",
                },
              ],
            },
            {
              heading: "Effects of microplastics",
              items: [
                {
                  kind: "gap",
                  n: 32,
                  text: "They cause injuries to the ____ of wildlife and affect their digestive systems.",
                  answer: ["mouths"],
                  why: '"There is evidence that microplastics harm small creatures in a variety of ways, such as by damaging their mouths, or by impairing their ability to feed..."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "They enter the food chain, e.g., in bottled and tap water, ____ and seafood.",
                  answer: ["salt"],
                  why: '"What\'s more, salt and many kinds of seafood have also been found to contain microplastics."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "They may not affect human health, but they are already banned in skin cleaning products and ____ in some countries.",
                  answer: ["toothpaste"],
                  why: '"...legislation which prevents manufacturers from adding plastic microbeads to shower gels, facial cleansers and toothpaste."',
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "Microplastics enter the soil through the air, rain and ____.",
                  answer: ["fertilisers", "fertilizers"],
                  why: '"What\'s more, many of the fertilisers used by both farmers and gardeners contain microplastics."',
                },
              ],
            },
            {
              heading: "Microplastics in the soil – a study by Anglia Ruskin University",
              items: [
                {
                  kind: "gap",
                  n: 36,
                  text: "Earthworms are important because they add ____ to the soil.",
                  answer: ["nutrients"],
                  why: '"By feeding on soil, they mix nutrients into it, thereby making it more fertile."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "The study aimed to find whether microplastics in earthworms affect the ____ of plants.",
                  answer: ["growth"],
                  why: '"The researchers set out to discover whether the introduction of microplastics into the soil — and the subsequent ingestion of these by earthworms — would impact soil quality and ultimately inhibit plant growth."',
                },
                {
                  kind: "text",
                  text: "The study found that microplastics caused:",
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "– ____ loss in earthworms",
                  answer: ["weight"],
                  why: '"The result was that the worms lost weight rapidly."',
                },
                {
                  kind: "text",
                  text: "– fewer seeds to germinate",
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "– a rise in the level of ____ in the soil.",
                  answer: ["acid"],
                  why: '"The team also discovered that there was an increase in the amount of acid found in the soil..."',
                },
                {
                  kind: "text",
                  text: "The study concluded:",
                },
                {
                  kind: "text",
                  text: "– soil should be seen as an important natural process.",
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "– changes to soil damage both ecosystems and ____.",
                  answer: ["society"],
                  why: '"...when soil becomes impoverished by the presence of microplastics, not only ecosystems but also the whole of society are negatively impacted."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "In today's lecture, I'm going to be talking about microplastics. Microplastics are tiny pieces of plastic smaller than five millimetres in size. Recently there's been a greater awareness that there are large quantities of plastic waste — big and small — in the environment. The amount of plastic waste in the oceans has received widespread attention, but far less is known about the effects of microplastics in freshwater and particularly in soil.",
        },
        {
          text: "Microplastics can enter the environment via a number of different sources. Threads and microfibres detach from synthetic clothing every time they're put in a washing machine, and these find their way into the water system. Other sources include big pieces of plastic waste that are already in the environment, and these break down into microscopic particles over a period of time. On a larger scale, factory waste is another route, as are tyres which wear down as cars, lorries and so on travel along road surfaces.",
        },
        {
          text: "We already understand some of the impacts of microplastics from studies involving fish and other animals. There is evidence that microplastics harm small creatures in a variety of ways, such as by damaging their mouths, or by impairing their ability to feed, for example when microplastics get lodged in their digestive system.",
        },
        {
          text: "Surprisingly perhaps, it is likely that humans consume microplastics, as these have been detected in a wide range of food and drink products, including bottled water, as well as in water that comes direct from the tap. What's more, salt and many kinds of seafood have also been found to contain microplastics.",
        },
        {
          text: "However, it's important to underline that there is not yet conclusive proof that microplastics cause significant harm to people. In many countries, including here in the UK, there is legislation which prevents manufacturers from adding plastic microbeads to shower gels, facial cleansers and toothpaste.",
        },
        {
          text: "It is very difficult to accurately estimate the total amount of microplastic particles in the soil as they can be hard to detect, but we do know they are carried in the air and deposited in the soil by rain. What's more, many of the fertilisers used by both farmers and gardeners contain microplastics.",
        },
        {
          text: "A team from the Anglia Ruskin University in Cambridge has carried out a study of the effects of microplastics on the digestive tracts of earthworms. These worms, which live in topsoil, are an essential component of our agricultural system. By feeding on soil, they mix nutrients into it, thereby making it more fertile.",
        },
        {
          text: "The researchers set out to discover whether the introduction of microplastics into the soil — and the subsequent ingestion of these by earthworms — would impact soil quality and ultimately inhibit plant growth. The short answer was, yes, it did. After placing three different types of microplastic particles into the soil, they planted perennial rye grass. The particles of microplastic, which included biodegradable PLA and conventional high-density polyethylene, or HDPE, were then ingested by the earthworms in the soil. The result was that the worms lost weight rapidly. What's more, a lower percentage than normal of the rye grass seeds germinated, and the researchers concluded that this was a direct result of the earthworms being unable to fulfil their normal role in making soil more fertile. The team also discovered that there was an increase in the amount of acid found in the soil, and this was attributed mainly to the microplastic particles from conventional HDPE plastic.",
        },
        {
          text: "The conclusions of the study make for very interesting reading — I've included the reference in the notes to give you at the end of this session. To summarise, the authors proposed the idea that we need to regard soil as we would regard any other process in nature. This means we should accept the implications of soil being dependent on decaying and dead matter constantly being passed through the bodies of earthworms. That is, when soil becomes impoverished by the presence of microplastics, not only ecosystems but also the whole of society are negatively impacted.",
        },
      ],
    },
  ],
};
