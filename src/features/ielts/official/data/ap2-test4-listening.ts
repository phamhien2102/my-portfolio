import type { OfficialListening } from "../types";

export const ap2Test4Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap2-test-4.mp3",
  durationMinutes: 32,
  parts: [
    {
      part: 1,
      title: "Part 1 · Advice on Family Visit",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–10",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Advice on family visit",
          sections: [
            {
              heading: "Accommodation",
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "____ Hotel on George Street",
                  answer: ["King's", "Kings"],
                  why: "Sandra: 'I always recommend people stay at the King's Hotel ... It's actually on George Street.'",
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "cost of family room per night: £____ (approx.)",
                  answer: ["125"],
                  why: "Sandra: 'If you book a family room, it's about £125 per night.'",
                },
              ],
            },
            {
              heading: "Recommended trips",
              items: [
                {
                  kind: "gap",
                  n: 3,
                  text: "a ____ tour of the city centre (starts in Carlton Square)",
                  answer: ["walking"],
                  why: "Sandra: 'Those bus tours are quite expensive. I think it's better to do a walking tour ... There's one that starts from Carlton Square.'",
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "a trip by ____ to the old fort",
                  answer: ["boat"],
                  why: "Sandra: 'one thing you could do is visit the old fort, and you could get there by boat.'",
                },
              ],
            },
            {
              heading: "Science Museum",
              items: [
                {
                  kind: "gap",
                  n: 5,
                  text: "best day to visit: ____",
                  answer: ["Tuesday"],
                  why: "Man: 'They're here from Saturday for four nights, so Tuesday would be best, I think.' Sandra agrees it won't be so crowded then.",
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "see the exhibition about ____, which opens soon",
                  answer: ["space"],
                  why: "Sandra: 'There's another one starting soon on space, which looks really good, too.'",
                },
              ],
            },
            {
              heading: "Food",
              items: [
                { kind: "text", text: "Clacton Market:" },
                {
                  kind: "gap",
                  n: 7,
                  text: "– good for ____ food",
                  answer: ["vegetarian"],
                  why: "Man: 'My cousin's vegetarian. I know it's one of the best places for that kind of food.'",
                },
                {
                  kind: "gap",
                  n: 8,
                  text: "– need to have lunch before ____ p.m.",
                  answer: ["2.30", "2:30"],
                  why: "Sandra: 'At the weekend, most of the stalls stop serving lunch at 2:30.'",
                },
              ],
            },
            {
              heading: "Theatre tickets",
              items: [
                {
                  kind: "gap",
                  n: 9,
                  text: "save up to ____% on ticket prices at bargaintickets.com",
                  answer: ["75"],
                  why: "Sandra: 'On some seats, there's a 75% discount.'",
                },
              ],
            },
            {
              heading: "Free activities",
              items: [
                { kind: "text", text: "Blakewell Gardens:" },
                { kind: "text", text: "– Roots Music Festival" },
                {
                  kind: "gap",
                  n: 10,
                  text: "– climb Telegraph Hill to see a view of the ____",
                  answer: ["port"],
                  why: "Sandra: 'climb Telegraph Hill. You'll be able to look right down on the port.'",
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Man",
          text: "Sandra, I seem to remember you had some family visitors staying with you recently.",
        },
        {
          speaker: "Sandra",
          text: "Yeah, that's right. My brother and his family were here a couple of months ago.",
        },
        {
          speaker: "Man",
          text: "Okay, good. Well, I wanted to ask your advice. I've got my cousin and her family visiting next month, and as I don't have kids, I have no idea where to take them.",
        },
        {
          speaker: "Sandra",
          text: "Right. What about accommodation? Are they going to stay with you in your flat?",
        },
        {
          speaker: "Man",
          text: "No — thankfully! There wouldn't be room. My cousin wants me to recommend a hotel. Do you know anywhere?",
        },
        {
          speaker: "Sandra",
          text: "Yes, I do. Actually, I always recommend people stay at the King's Hotel.",
        },
        { speaker: "Man", text: "Where's that near?" },
        {
          speaker: "Sandra",
          text: "It's about five minutes' walk from Murray Station, so nice and central. It's actually on George Street.",
        },
        {
          speaker: "Man",
          text: "Oh, yes, I know. I think they're on quite a tight budget, so how much roughly is it to stay there?",
        },
        {
          speaker: "Sandra",
          text: "If you book a family room, it's about £125 per night. My brother paid for two double rooms in the end, and I think that was around £95 for each room.",
        },
        { speaker: "Man", text: "Oh, that's not too bad." },
        { speaker: "Sandra", text: "So, how old are your cousin's kids?" },
        {
          speaker: "Man",
          text: "Twelve and nine. So I want to organise some trips while they're here. I was thinking of doing a bus tour of the city centre, as none of them have been here before.",
        },
        {
          speaker: "Sandra",
          text: "Those bus tours are quite expensive. I think it's better to do a walking tour — it gives you a much better feel for the city. There's one that starts from Carlton Square. It takes a couple of hours and doesn't cost that much.",
        },
        { speaker: "Man", text: "Sounds good, I'll look that up. Thanks." },
        {
          speaker: "Sandra",
          text: "If the weather's nice, one thing you could do is visit the old fort, and you could get there by boat. The whole trip takes half a day.",
        },
        {
          speaker: "Man",
          text: "That's a really good idea — I'd like to do that myself. And if the weather's bad, I was thinking they could go to the Science Museum, though maybe they could do that when I'm at work.",
        },
        { speaker: "Sandra", text: "Yeah, don't forget it's closed on Mondays." },
        {
          speaker: "Man",
          text: "They're here from Saturday for four nights, so Tuesday would be best, I think.",
        },
        {
          speaker: "Sandra",
          text: "And it won't be so crowded then — Saturdays are terrible. I took my kids to the exhibition on old computers there, and it was far too crowded. I wanted to go back, though it's finished now.",
        },
        { speaker: "Man", text: "That's a shame — my cousin's kids would have enjoyed that." },
        {
          speaker: "Sandra",
          text: "There's another one starting soon on space, which looks really good, too.",
        },
        { speaker: "Man", text: "Okay, well, I'll mention that to my cousin." },
        { speaker: "Sandra", text: "Have you thought about where to take them to eat?" },
        {
          speaker: "Man",
          text: "Well, I really like all the food stalls at Clacton Market. My cousin's vegetarian, and I know it's one of the best places for that kind of food.",
        },
        {
          speaker: "Sandra",
          text: "Definitely, and there'll be loads of choice for the kids, too. You need to get there quite early, though — at the weekend, most of the stalls stop serving lunch at 2:30.",
        },
        {
          speaker: "Man",
          text: "Good point, it's all going to need careful planning. My cousin said she'd love to take the kids to a show at the theatre, though tickets are so expensive.",
        },
        {
          speaker: "Sandra",
          text: "I know, though you can get some good deals if you book online with bargaintickets.com for the following day. On some seats, there's a 75% discount.",
        },
        { speaker: "Man", text: "Really? I must try and get some." },
        {
          speaker: "Sandra",
          text: "Yeah, and there are lots of things you can do for free as well — no need to spend a fortune.",
        },
        { speaker: "Man", text: "Like what?" },
        {
          speaker: "Sandra",
          text: "They're coming next month, right? Well, check and see if it's the same weekend as the Roots Music Festival in Blakewell Gardens.",
        },
        { speaker: "Man", text: "R-O-O-T-S?" },
        {
          speaker: "Sandra",
          text: "Yeah, check it out online. It's always a family-friendly event and there's no entry charge.",
        },
        { speaker: "Man", text: "That sounds perfect." },
        {
          speaker: "Sandra",
          text: "And if you're in Blakewell Gardens, climb Telegraph Hill. You'll be able to look right down on the port. Everyone's always really impressed because it's so huge.",
        },
        {
          speaker: "Man",
          text: "Oh, yeah, I've been meaning to do that for ages — I've heard the views are amazing.",
        },
        { speaker: "Sandra", text: "Yeah, it's really worth the effort." },
        { speaker: "Man", text: "Well, that's given me loads of ideas. Thanks so much!" },
      ],
    },
    {
      part: 2,
      title: "Part 2 · Football Stadium Tour",
      audioStartSec: 442,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 11 and 12",
          instructions: "Choose TWO letters, A–E.",
          numbers: [11, 12],
          prompt:
            "Which TWO things does the speaker say about visiting the football stadium with children?",
          options: [
            { key: "A", label: "Children can get their photo taken with a football player." },
            { key: "B", label: "There is a competition for children today." },
            { key: "C", label: "Parents must stay with their children at all times." },
            { key: "D", label: "Children will need sunhats and drinks." },
            { key: "E", label: "The café has a special offer on meals for children." },
          ],
          answers: ["B", "C"],
          why: "Guide: 'Please don't let your children wander off on their own, even for a minute' (C) and 'children are invited to do a football-themed drawing. We'll pick the best one at the end of the afternoon ... send your prize' (B).",
        },
        {
          kind: "mcq2",
          title: "Questions 13 and 14",
          instructions: "Choose TWO letters, A–E.",
          numbers: [13, 14],
          prompt: "Which TWO features of the stadium tour are new this year?",
          options: [
            { key: "A", label: "VIP tour" },
            { key: "B", label: "360 cinema experience" },
            { key: "C", label: "audio guide" },
            { key: "D", label: "dressing room tour" },
            { key: "E", label: "tours in other languages" },
          ],
          answers: ["A", "C"],
          why: "Guide: 'collect headphones from the reception, and then you can listen to the pre-recorded information at your own speed. We've only just introduced this feature' (C) and 'book one of our VIP tours. We've only just started offering these' (A).",
        },
        {
          kind: "match",
          title: "Questions 15–20",
          instructions:
            "Which event in the history of football in the UK took place in each of the following years? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 15–20.",
          boxTitle: "Events in the history of football",
          questionsHeading: "Year",
          choices: [
            { key: "A", label: "the introduction of pay for the players" },
            { key: "B", label: "a change to the design of the goal" },
            { key: "C", label: "the first use of lights for matches" },
            { key: "D", label: "the introduction of goalkeepers" },
            { key: "E", label: "the first international match" },
            { key: "F", label: "two changes to the rules of the game" },
            { key: "G", label: "the introduction of a fee for spectators" },
            { key: "H", label: "an agreement on the length of a game" },
          ],
          questions: [
            {
              n: 15,
              text: "1870",
              answer: "D",
              why: "'1870 was also the year that football teams started to include a player whose role it was to guard the goal.'",
            },
            {
              n: 16,
              text: "1874",
              answer: "F",
              why: "'in 1874, referees were allowed to send players off if they committed certain offences. And also in that year, teams started having to swap ends at half-time.'",
            },
            {
              n: 17,
              text: "1875",
              answer: "B",
              why: "'In 1875, that tape was replaced with the solid crossbar that we're familiar with today.'",
            },
            {
              n: 18,
              text: "1877",
              answer: "H",
              why: "'in the same year [1877] all the clubs decided to set a limit of 90 minutes for each match.'",
            },
            {
              n: 19,
              text: "1878",
              answer: "C",
              why: "'By 1878 ... electric lamps were installed on certain pitches. This was a significant change as games could then be played in the evenings all year round.'",
            },
            {
              n: 20,
              text: "1880",
              answer: "G",
              why: "'In 1880, clubs began to charge fans for admission to games.'",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Guide",
          text: "I'd like to give you some useful information about your visit to the stadium today, and then we'll start the tour of the areas of the stadium that are open to visitors. I can see lots of children here today, so just to let mums and dads know a few things before we start: the stadium has lots of stairs and the players' tunnel is very dark. Please don't let your children wander off on their own, even for a minute — we don't want any accidents or anyone getting frightened.",
        },
        {
          text: "Cameras are permitted everywhere and you can take pictures of your child shooting a penalty; assistants are helping to organise this and hopefully the queue won't be too long. It's very hot and sunny out on the pitch today. You can get food and drink at the café, and I really recommend the healthy lunch boxes for children. Also in the café, children are invited to do a football-themed drawing. We'll pick the best one at the end of the afternoon, so don't forget to put your name and contact details on the back — that way, if you've left the stadium before then, we'll send your prize, though sadly we can't return drawings.",
        },
        {
          text: "I'd like to mention some features of the tour. We'll start with the 360 cinema experience, which has been very popular over the years, and then I'll take you to the players' dressing rooms before going outside to the seating area and the pitch. I should say, if you'd prefer your visit to be self-guided, please collect headphones from the reception, and then you can listen to the pre-recorded information at your own speed. We've only just introduced this feature and would appreciate your feedback. We're thinking of offering tours in other languages in future, so if you have any thoughts on that, we'd welcome those, too. If you plan to return another time, you might like to book one of our VIP tours — we've only just started offering these and they can be booked online.",
        },
        {
          text: "Now, the stadium you see today was built in 1989 as part of a three-year redevelopment project. While that project was going on, the team had to play its matches at the ground of another club. Apart from that, the club has been here on this site since 1870. As some of you may know, that was the start of a really important decade in the history of football in this country. For example, 1870 was also the year that football teams started to include a player whose role it was to guard the goal — it's hard to imagine what the game must have been like without someone in that position, isn't it?",
        },
        {
          text: "In 1872 and 1873, many other clubs were established both here and abroad. And the following year, in 1874, referees were allowed to send players off if they committed certain offences. And also in that year, teams started having to swap ends at half-time. One fact I was interested to discover was that in early football games, the aim was for the scorer to get the ball between two flagposts, and later between sticks joined at the top with a piece of tape. In 1875, that tape was replaced with the solid crossbar that we're familiar with today.",
        },
        {
          text: "1877 saw the founding of further new clubs, and the history books tell us that in the same year all the clubs decided to set a limit of 90 minutes for each match. Before that it was a more casual arrangement, and this sometimes caused huge arguments — and sometimes fights — during matches when one team called the end of the game and the other team wanted to play on to try and score a winning goal.",
        },
        {
          text: "By 1878, the number of teams in the football league increased again. In addition, referees started using whistles and electric lamps were installed on certain pitches. This was a significant change as games could then be played in the evenings all year round. In 1880, clubs began to charge fans for admission to games, even though players were still amateurs and had other proper jobs. That's hard to imagine in the modern professional game, where top players earn significant sums of money from both playing and commercial activities.",
        },
      ],
    },
    {
      part: 3,
      title: "Part 3 · Teaching Handwriting",
      audioStartSec: 951,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 21 and 22",
          instructions: "Choose TWO letters, A–E.",
          numbers: [21, 22],
          prompt:
            "Which TWO benefits for children of learning to write did both students find surprising?",
          options: [
            { key: "A", label: "improved fine motor skills" },
            { key: "B", label: "improved memory" },
            { key: "C", label: "improved concentration" },
            { key: "D", label: "improved imagination" },
            { key: "E", label: "improved spatial awareness" },
          ],
          answers: ["C", "E"],
          why: "Concentration (C): 'What's less obvious is how it helps develop their concentration' / 'that aspect of handwriting had never occurred to me before.' Spatial awareness (E): 'I'd never associated spatial awareness with handwriting either' / 'I thought that too.'",
        },
        {
          kind: "mcq2",
          title: "Questions 23 and 24",
          instructions: "Choose TWO letters, A–E.",
          numbers: [23, 24],
          prompt:
            "For children with dyspraxia, which TWO problems with handwriting do the students think are easiest to correct?",
          options: [
            { key: "A", label: "not spacing letters correctly" },
            { key: "B", label: "not writing in a straight line" },
            { key: "C", label: "applying too much pressure when writing" },
            { key: "D", label: "confusing letter shapes" },
            { key: "E", label: "writing very slowly" },
          ],
          answers: ["A", "C"],
          why: "Pressure (C): 'using one of those pens that lights up if you press too hard. That seems like a really simple solution.' / 'Yes, absolutely.' Letter spacing (A): 'One quite simple thing you can do is to use grid paper so they write each letter in a box and that trains them to space the letters correctly.'",
        },
        {
          kind: "mcq",
          title: "Questions 25–30",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Teaching handwriting",
          questions: [
            {
              n: 25,
              text: "What does the woman say about using laptops to teach writing to children with dyslexia?",
              options: [
                { key: "A", label: "Children often lack motivation to learn that way." },
                { key: "B", label: "Children become fluent relatively quickly." },
                { key: "C", label: "Children react more positively if they make a mistake." },
              ],
              answer: "C",
              why: "Woman: 'it's not as frustrating for them if they get things wrong. On a keyboard, they can be more willing to have a go.'",
            },
            {
              n: 26,
              text: "When discussing whether to teach cursive or print writing, the woman thinks that",
              options: [
                { key: "A", label: "cursive writing disadvantages a certain group of children." },
                { key: "B", label: "print writing is associated with lower academic performance." },
                {
                  key: "C",
                  label: "most teachers in the UK prefer a traditional approach to handwriting.",
                },
              ],
              answer: "A",
              why: "Woman: 'it's been proved that cursive is more difficult to learn, especially for children with learning difficulties who find joining up letters is really challenging.'",
            },
            {
              n: 27,
              text: "According to the students, what impact does poor handwriting have on exam performance?",
              options: [
                {
                  key: "A",
                  label: "There is evidence to suggest grades are affected by poor handwriting.",
                },
                { key: "B", label: "Neat handwriting is less important now than it used to be." },
                {
                  key: "C",
                  label: "Candidates write more slowly and produce shorter answers.",
                },
              ],
              answer: "A",
              why: "Man: 'research shows that I was right to worry.' Woman: 'Marks are definitely affected if examiners can't read the script.'",
            },
            {
              n: 28,
              text: "What prediction does the man make about the future of handwriting?",
              options: [
                { key: "A", label: "Touch typing will be taught before writing by hand." },
                { key: "B", label: "Children will continue to learn to write by hand." },
                { key: "C", label: "People will dislike handwriting on digital devices." },
              ],
              answer: "B",
              why: "Man: 'I can't see that changing much ... teachers understand the value of handwriting. It's a basic life skill.'",
            },
            {
              n: 29,
              text: "The woman is concerned that relying on digital devices has made it difficult for her to",
              options: [
                { key: "A", label: "take detailed notes." },
                { key: "B", label: "spell and punctuate." },
                { key: "C", label: "read old documents." },
              ],
              answer: "B",
              why: "Woman: 'my mum is shocked by my awful spelling and the fact that my punctuation is really inconsistent. I think you can put that down to lack of practice.'",
            },
            {
              n: 30,
              text: "How do the students feel about their own handwriting?",
              options: [
                { key: "A", label: "concerned they are unable to write quickly" },
                { key: "B", label: "embarrassed by comments made about it" },
                { key: "C", label: "regretful that they have lost the habit" },
              ],
              answer: "C",
              why: "Man: 'Personally, I miss writing by hand. I hardly ever write anything now ... It's a shame.' Woman: 'I know, I feel the same way.'",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Man",
          text: "How are you getting on with the assignment on handwriting?",
        },
        {
          speaker: "Woman",
          text: "Not too bad. You know, I hadn't realised that children benefit in so many ways from learning to write. It's such an important skill, and yet most people think handwriting is less important than in the past because people hardly ever write by hand these days.",
        },
        {
          speaker: "Man",
          text: "Yes, and all the evidence suggests children should learn to write by hand before they learn to type — not least because it helps their memory.",
        },
        {
          speaker: "Woman",
          text: "That's right. The physical act of writing helps children to remember letters — that seems pretty obvious when you think about it. What's less obvious is how it helps develop their concentration: they have to sit still and focus on one thing.",
        },
        {
          speaker: "Man",
          text: "Yeah, that aspect of handwriting had never occurred to me before.",
        },
        {
          speaker: "Woman",
          text: "Same here. I'm not sure I understand how it improves children's imagination, though.",
        },
        {
          speaker: "Man",
          text: "Well, there was that study which showed that primary-age children generated more ideas when they were writing by hand than using a keyboard. I would have guessed that would be the case. Yeah, I'd never associated spatial awareness with handwriting either — I thought spatial awareness was more to do with knowing where you are in relation to objects or other people.",
        },
        {
          speaker: "Woman",
          text: "I thought that too, though good spatial awareness is essential for writing because you have to space words correctly. It's not just fine motor skills that improve through writing, as I'd always assumed.",
        },
        {
          speaker: "Man",
          text: "Handwriting is so much harder for children with dyspraxia, who have problems coordinating movement. It's good there are lots of things you can do in the classroom to help them. They need so much more support with letter formation — you need to play lots of games to help them distinguish letter shapes. It takes a lot of patience.",
        },
        {
          speaker: "Woman",
          text: "Yeah, I like the idea of using one of those pens that lights up if you press too hard. That seems like a really simple solution.",
        },
        {
          speaker: "Man",
          text: "Yes, absolutely. I'm not sure there's much you can do about children with dyspraxia writing very slowly; it's more important to focus on accuracy, and as they get more confident I think they eventually speed up.",
        },
        {
          speaker: "Woman",
          text: "One quite simple thing you can do is to use grid paper so they write each letter in a box, and that trains them to space the letters correctly.",
        },
        {
          speaker: "Man",
          text: "Indeed — that's more important for legibility than trying to get them to write in a straight line. For some children, it might be better to teach them to write on a laptop rather than by hand, like children with dyslexia. They often really struggle with handwriting, and some just give up.",
        },
        {
          speaker: "Woman",
          text: "Yeah, it's not as frustrating for them if they get things wrong. On a keyboard, they can be more willing to have a go — though I read that developing fluency isn't any faster.",
        },
        {
          speaker: "Man",
          text: "That's right. Did you read that article on the benefits of teaching print rather than cursive handwriting, where the letters are joined up?",
        },
        {
          speaker: "Woman",
          text: "Yes. Well, in the past, cursive writing was certainly considered more stylish and educated, though not anymore. Teachers' attitudes have changed because it's been proved that cursive is more difficult to learn, especially for children with learning difficulties who find joining up letters really challenging.",
        },
        {
          speaker: "Man",
          text: "I agree. I was always worried that my poor handwriting affected my exam results, and now research shows that I was right to worry. I'm sure a lot of students think it's unfair that they're being judged on their handwriting, not just their knowledge.",
        },
        {
          speaker: "Woman",
          text: "Marks are definitely affected if examiners can't read the script. That's why it's always been so important to teach children to write legibly. Do you think the role of handwriting will change in the future?",
        },
        {
          speaker: "Man",
          text: "I can't see that changing much. Touch typing still isn't taught in most schools, which is a shame, though maybe that won't be necessary in the future because people will also be able to write by hand on digital devices. Anyway, teachers understand the value of handwriting — it's a basic life skill.",
        },
        {
          speaker: "Woman",
          text: "True. However, the fact is that people are writing by hand less and less and relying on digital devices. That does cause some problems.",
        },
        { speaker: "Man", text: "You mean like note-taking? There are lots of apps for that." },
        {
          speaker: "Woman",
          text: "And for reading historical documents, apparently — though my mum is shocked by my awful spelling and the fact that my punctuation is really inconsistent. I think you can put that down to lack of practice.",
        },
        {
          speaker: "Man",
          text: "I expect so. Personally, I miss writing by hand. I hardly ever write anything now. I remember my grandparents had such beautiful handwriting and it was so individual. Nobody I know would be able to identify my handwriting now. It's a shame.",
        },
        {
          speaker: "Woman",
          text: "I know, I feel the same way. I used to write a diary by hand and now I do that digitally — it just seems less effort to do it that way.",
        },
      ],
    },
    {
      part: 4,
      title: "Part 4 · Chembe Bird Sanctuary Research",
      audioStartSec: 1424,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Research in the area around the Chembe Bird Sanctuary",
          sections: [
            {
              heading: "The importance of birds of prey to the local communities",
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "They destroy ____ and other rodents.",
                  answer: ["rats"],
                  why: "'a lot of damage can be caused to farmers' crops by rodents such as rats, which would consume the crops ... if they weren't hunted and killed by the birds.'",
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "They help to prevent farmers from being bitten by ____.",
                  answer: ["snakes"],
                  why: "'a major danger to rural workers is snakes whose bite may be dangerous or even fatal, and birds of prey have a major role in keeping their populations under control.'",
                },
                {
                  kind: "text",
                  text: "They have been an important part of the local culture for many years.",
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "They now support the economy by encouraging ____ in the area.",
                  answer: ["tourism"],
                  why: "'tourism has become an important source of revenue for them.'",
                },
              ],
            },
            {
              heading: "Falling numbers of birds of prey",
              items: [
                { kind: "text", text: "The birds may be accidentally killed:" },
                {
                  kind: "gap",
                  n: 34,
                  text: "– by ____ when they are hunting or sleeping",
                  answer: ["traffic"],
                  why: "'Fatalities occur when birds alight on roads to catch and eat their prey and are hit by fast-moving traffic ... birds may regard the quieter roads as safe places to sleep.'",
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "– by electrocution from contact with power lines, especially at times when there is a lot of ____",
                  answer: ["rain"],
                  why: "'This is a particular danger in the heavy rain which can occur in the region in the months from December to April.'",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "Local farmers may illegally shoot them or ____ them.",
                  answer: ["poison"],
                  why: "'farmers may shoot these birds, which is illegal ... Or they may poison the birds, which again is illegal.'",
                },
              ],
            },
            {
              heading: "Ways of protecting chickens from birds of prey",
              items: [
                { kind: "text", text: "clearing away vegetation from the area (unhelpful)" },
                {
                  kind: "gap",
                  n: 37,
                  text: "providing a ____ for chickens (expensive)",
                  answer: ["building"],
                  why: "'keep them safe from predators inside a building, though this would cost far too much to be a practical solution.'",
                },
                { kind: "text", text: "frightening birds of prey by:" },
                {
                  kind: "gap",
                  n: 38,
                  text: "– keeping a ____",
                  answer: ["dog"],
                  why: "'Most of the farmers had at least one dog and said this was a big help at scaring away the predators.'",
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "– making a ____ — e.g. with metal objects",
                  answer: ["noise"],
                  why: "'hit pans with a metal spoon so that the resulting noise would succeed in driving away birds.'",
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "A ____ of methods is usually most effective.",
                  answer: ["combination"],
                  why: "'rather than just using one method, they were forced to use a combination for them to have any effect.'",
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "Today we're looking at different types of conflicts that may arise between wildlife and humans at the boundaries of protected areas such as national parks and animal sanctuaries. I'd like to illustrate this by telling you about some research that I've been involved in recently in the central African country of Zambia, in the area around the Chembe Bird Sanctuary, which contains over 300 of the listed birds of Zambia. These include a number of birds of prey — such as eagles, hawks, and owls — that live by hunting and killing other birds and animals.",
        },
        {
          text: "Now, most of the people living in the local communities near to the bird sanctuary are small-scale farmers, and these birds of prey provide important social and ecological benefits to them. For example, a lot of damage can be caused to farmers' crops by rodents such as rats, which would consume the crops as they grow in the fields as well as after harvesting if they weren't hunted and killed by the birds. And the predatory habits of these birds also protect farmers in other ways: for example, a major danger to rural workers is snakes whose bite may be dangerous or even fatal, and birds of prey have a major role in keeping their populations under control.",
        },
        {
          text: "Local people have always been aware of these benefits, and for years — even before the sanctuary was opened in 1973 — the birds played a key role in the culture of the region. However, more recently, the sanctuary and its birds have also become increasingly important to the community in economic terms, because at present, after a relatively slow start, tourism has become an important source of revenue for them.",
        },
        {
          text: "However, although these birds of prey are protected by the government, their numbers are falling. Some of these deaths are accidental. Fatalities occur when birds alight on roads to catch and eat their prey and are hit by fast-moving traffic. Drivers in Zambia have to take special care at night as birds may regard the quieter roads as safe places to sleep. Accidental deaths may also occur if these birds fly close to high-voltage power lines, as they may be electrocuted. This is a particular danger in the heavy rain which can occur in the region in the months from December to April.",
        },
        {
          text: "And local farmers also pose a threat to these birds. As well as growing crops, small-scale farmers in the area also rear chickens. These provide food for the farmers' families as well as being an important source of income, yet they're also an easy target for birds of prey. And so farmers may shoot these birds, which is illegal though understandable; or they may poison the birds, which again is illegal and can have negative effects on the ecosystem.",
        },
        {
          text: "So how else can farmers protect their chickens from birds of prey? Some people believe that to prevent the predators from settling near the area where the chickens are kept, it's best to keep this area free from vegetation. Yet in fact, this is counterproductive, as it means the chickens have no cover to hide in and they'll be easier for the birds to see. Another possibility would be to prevent the chickens from going outside at all and to keep them safe from predators inside a building, though this would cost far too much to be a practical solution.",
        },
        {
          text: "Nearly all the farmers reported that they spent a lot of time and effort trying to frighten off the birds of prey without actually harming them. Most of the farmers had at least one dog and said this was a big help at scaring away the predators. Some of the farmers also reported that during the breeding season, when the chickens were particularly vulnerable, they encouraged their children to watch over the chickens and to hit pans with a metal spoon so that the resulting noise would succeed in driving away birds that were trying to seize the young chicks.",
        },
        {
          text: "None of these methods was 100% effective. So, as a result, the village people told us that rather than just using one method, they were forced to use a combination for them to have any effect. And even so, these birds of prey remain a major threat to the chickens' survival and cause considerable economic loss to farmers — so we looked at the possibility of a longer-term solution.",
        },
      ],
    },
  ],
};
