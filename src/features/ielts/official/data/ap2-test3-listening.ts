import type { OfficialListening } from "../types";

export const ap2Test3Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap2-test-3.mp3",
  durationMinutes: 32,
  parts: [
    {
      part: 1,
      title: "Part 1 · Furniture Rental Companies",
      audioStartSec: 0,
      groups: [
        {
          kind: "table",
          title: "Questions 1–10",
          instructions: "Complete the table below.",
          limit: "ONE WORD AND/OR A NUMBER",
          caption: "Furniture Rental Companies",
          columns: ["Name of company", "Information about costs", "Additional notes"],
          rows: [
            [
              "Peak Rentals",
              "Prices range from $105 to ${{1}} per room per month.",
              "• The furniture is very {{2}}.\n• Delivers in 1–2 days.\n• Special offer: free {{3}} with every living room set.",
            ],
            [
              "{{4}} and Oliver",
              "Mid-range prices.\n12% monthly fee for {{5}}.",
              "Also offers a cleaning service.",
            ],
            [
              "Larch Furniture",
              "Offers cheapest prices for renting furniture and {{6}} items.",
              "• Must have own {{7}}.\n• Minimum contract length: six months.",
            ],
            [
              "{{8}} Rentals",
              "See the {{9}} for the most up-to-date prices.",
              "{{10}} are allowed within 7 days of delivery.",
            ],
          ],
          gaps: [
            {
              n: 1,
              answer: ["239"],
              why: "House Owner: 'the monthly price per room starts at $105 and goes up to $239.'",
            },
            {
              n: 2,
              answer: ["modern"],
              why: "House Owner: 'People have mentioned that the furniture from Peak Rentals is more modern than any of the other companies.'",
            },
            {
              n: 3,
              answer: ["lamp"],
              why: "House Owner: 'If you rent living room furniture ... you'll also get a lamp at no extra cost.'",
            },
            {
              n: 4,
              answer: ["Aaron"],
              why: "House Owner: 'Then you could try Aaron and Oliver ... Aaron — A-A-R-O-N.'",
            },
            {
              n: 5,
              answer: ["damage"],
              why: "House Owner: 'they charge an extra 12% every month in case of damage.'",
            },
            {
              n: 6,
              answer: ["electronic", "electronics"],
              why: "House Owner: 'it has the lowest prices in town. That's for both furniture and also electronic equipment.'",
            },
            {
              n: 7,
              answer: ["insurance"],
              why: "House Owner: 'you have to take out insurance on the furniture, and you need to organise that yourself.'",
            },
            {
              n: 8,
              answer: ["Space"],
              why: "House Owner: 'It's called Space Rentals, and it's located very near to the house.'",
            },
            {
              n: 9,
              answer: ["app"],
              why: "House Owner: 'it's best to use their app to find out what it would cost you to use them.'",
            },
            {
              n: 10,
              answer: ["exchanges"],
              why: "House Owner: 'you can request exchanges as long as you do that within a week of receiving it.'",
            },
          ],
        },
      ],
      transcript: [
        { speaker: "House Owner", text: "Good morning." },
        {
          speaker: "Shelley Meyer",
          text: "Hi, this is Shelley Meyer. I'm renting your house on Archwood Avenue — I'm due to move in next week.",
        },
        { speaker: "House Owner", text: "Oh, yes. Hello, Ms Meyer. What can I do for you?" },
        {
          speaker: "Shelley Meyer",
          text: "When I viewed the house, I told you I'll most probably need to rent some furniture — at least until I know whether my temporary work contract is going to be made permanent.",
        },
        {
          speaker: "House Owner",
          text: "Yes, of course, I remember. And I said I could give you some information about furniture rental companies in the city.",
        },
        { speaker: "Shelley Meyer", text: "That's right." },
        {
          speaker: "House Owner",
          text: "Well, the biggest company is called Peak Rentals. I've recommended them to other people and I've always heard positive reports about them.",
        },
        { speaker: "Shelley Meyer", text: "Could you give me an idea of their costs?" },
        {
          speaker: "House Owner",
          text: "Sure. I actually have one of their brochures here. It says the monthly price per room starts at $105 and goes up to $239 — that depends on which rooms you need furniture for, of course.",
        },
        {
          speaker: "Shelley Meyer",
          text: "Sure, it's just to get a general idea of how much it's going to cost. And you said you had some positive feedback about this company?",
        },
        {
          speaker: "House Owner",
          text: "Yes. People have mentioned that the furniture from Peak Rentals is more modern than any of the other companies. And also, once you place an order, the furniture will be delivered to you in just one or two days.",
        },
        { speaker: "Shelley Meyer", text: "That would be really helpful." },
        {
          speaker: "House Owner",
          text: "Oh, and the brochure says that there's a special offer at the moment: if you rent living room furniture — I believe that's a set of chairs and a TV table — you'll also get a lamp at no extra cost.",
        },
        {
          speaker: "Shelley Meyer",
          text: "Okay, though you know that price range you gave is more than I was hoping to pay.",
        },
        { speaker: "House Owner", text: "Then you could try Aaron and Oliver." },
        { speaker: "Shelley Meyer", text: "Sorry — what and Oliver?" },
        { speaker: "House Owner", text: "Aaron. A-A-R-O-N." },
        { speaker: "Shelley Meyer", text: "Okay. Are they cheaper?" },
        {
          speaker: "House Owner",
          text: "I'd say they're a mid-price company, but if you chose them, you need to be aware that they charge an extra 12% every month in case of damage.",
        },
        { speaker: "Shelley Meyer", text: "Oh, I see. I'd have to do the maths carefully then." },
        {
          speaker: "House Owner",
          text: "Right. But one helpful thing is that they also do cleaning for customers.",
        },
        { speaker: "Shelley Meyer", text: "For the furniture?" },
        { speaker: "House Owner", text: "For the house." },
        { speaker: "Shelley Meyer", text: "Oh, I see. I probably won't need that." },
        {
          speaker: "House Owner",
          text: "Another company to consider is Larch Furniture. It's quite new and it has the lowest prices in town. That's for both furniture and also electronic equipment.",
        },
        {
          speaker: "Shelley Meyer",
          text: "Well, that would be good. I'm not bringing much with me, and I won't have much time to go shopping after I start my job.",
        },
        {
          speaker: "House Owner",
          text: "There are two things you need to know about Larch Furniture. First of all, you have to take out insurance on the furniture, and you need to organise that yourself.",
        },
        { speaker: "Shelley Meyer", text: "That wouldn't be too hard." },
        {
          speaker: "House Owner",
          text: "Also, you can't take out a contract for less than six months, custom-wise, though I figure that might not be a problem for you — you're renting the house for 12 months after all, aren't you?",
        },
        { speaker: "Shelley Meyer", text: "Yes. Okay, well—" },
        {
          speaker: "House Owner",
          text: "Sorry to interrupt — I just thought of another furniture rental company. It's called Space Rentals, and it's located very near to the house.",
        },
        { speaker: "Shelley Meyer", text: "Okay." },
        {
          speaker: "House Owner",
          text: "I don't have any information about their charges, so it's best to use their app to find out what it would cost you to use them.",
        },
        { speaker: "Shelley Meyer", text: "Okay, thanks, I'll do that." },
        {
          speaker: "House Owner",
          text: "One good thing about that company is that if you don't like the furniture once it's delivered, you can request exchanges, as long as you do that within a week of receiving it.",
        },
        {
          speaker: "Shelley Meyer",
          text: "That sounds really great. Okay, well, thanks very much — that's so helpful.",
        },
      ],
    },
    {
      part: 2,
      title: "Part 2 · Bidcaster Archaeological Dig",
      audioStartSec: 440,
      groups: [
        {
          kind: "mcq",
          title: "Questions 11–16",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 11,
              text: "Who was responsible for starting the community project?",
              options: [
                { key: "A", label: "the castle owners" },
                { key: "B", label: "a national charity" },
                { key: "C", label: "the local council" },
              ],
              answer: "B",
              why: "Hayden works for the town council, 'but I was asked to join the project by NHA, a charity which sets up projects like this up and down the country.'",
            },
            {
              n: 12,
              text: "How was the gold coin found?",
              options: [
                { key: "A", label: "Heavy rain had removed some of the soil." },
                { key: "B", label: "The ground was dug up by wild rabbits." },
                { key: "C", label: "A person with a metal detector searched the area." },
              ],
              answer: "A",
              why: "'Here, a walker found it on the ground after a rainstorm washed away some of the earth and sand.'",
            },
            {
              n: 13,
              text: "What led the archaeologists to believe there was an ancient village on this site?",
              options: [
                { key: "A", label: "the lucky discovery of old records" },
                { key: "B", label: "the bases of several structures visible in the grass" },
                { key: "C", label: "the unusual stones found near the castle" },
              ],
              answer: "A",
              why: "'Just by chance, the team found some old maps and documents in our library, which showed 500-year-old drawings of ruined buildings on the grassy area...'",
            },
            {
              n: 14,
              text: "What are the team still hoping to find?",
              options: [
                { key: "A", label: "everyday pottery" },
                { key: "B", label: "animal bones" },
                { key: "C", label: "pieces of jewellery" },
              ],
              answer: "C",
              why: "'Normally, you'd expect to find brooches and other jewellery, but we're still waiting to uncover any such items.'",
            },
            {
              n: 15,
              text: "What was found on the other side of the river to the castle?",
              options: [
                { key: "A", label: "the remains of a large palace" },
                { key: "B", label: "the outline of fields" },
                { key: "C", label: "a number of small huts" },
              ],
              answer: "B",
              why: "'No other houses or huts so far, but we can see the borders of an ancient field system.'",
            },
            {
              n: 16,
              text: "What do the team plan to do after work ends this summer?",
              options: [
                { key: "A", label: "prepare a display for a museum" },
                { key: "B", label: "take part in a television programme" },
                { key: "C", label: "start to organise school visits" },
              ],
              answer: "C",
              why: "'In the meantime, we're putting on a series of guided tours for school groups this autumn.'",
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 17–20",
          instructions:
            "Label the map below. Choose the correct letter, A–G, next to Questions 17–20.",
          imageSrc: "/ielts/official/ap2-test-3-listening-map.png",
          imageAlt: "Map of Bidcaster Archaeological Dig showing locations A to G",
          hideChoicesBox: true,
          choices: [
            { key: "A", label: "Location A" },
            { key: "B", label: "Location B" },
            { key: "C", label: "Location C" },
            { key: "D", label: "Location D" },
            { key: "E", label: "Location E" },
            { key: "F", label: "Location F" },
            { key: "G", label: "Location G" },
          ],
          questions: [
            {
              n: 17,
              text: "bridge foundations",
              answer: "C",
              why: "'take the main path ahead of you. Go straight on and keep going till the path bends to the left. You'll see a smaller track leading off to the right. Follow that to take you to the river where the divers are' — Location C.",
            },
            {
              n: 18,
              text: "rubbish pit",
              answer: "A",
              why: "'This is very near the castle walls in the north-west corner of the site' — Location A.",
            },
            {
              n: 19,
              text: "meeting hall",
              answer: "G",
              why: "'It's the largest structure in a central area of the site next to the current excavation area' — Location G.",
            },
            {
              n: 20,
              text: "fish pond",
              answer: "E",
              why: "'from here, you turn right at the first information board you come to and follow the path into the trees. Before you come out of the trees, you'll see it on your right' — Location E.",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Hayden (Archaeologist)",
          text: "Hello, I'm Hayden. I'm one of the archaeologists investigating the site here at Bidcaster. This is the third summer for this community project and most of the people digging here are volunteers. I'm a full-time archaeologist for the town council, but I was asked to join the project by NHA, a charity which sets up projects like this up and down the country. As you can see, we're next to Bidcaster Castle, which is great because the owners let us use their facilities.",
        },
        {
          text: "So, how did we get to where we are today? Many archaeology projects happen when an ancient object is found — and in our case, that object was a gold coin. Coins are often found by people using metal detectors to look for things buried in the ground, or coins are uncovered when wild animals like rabbits have been digging tunnels. Here, a walker found it on the ground after a rainstorm washed away some of the earth and sand. When the story of the gold coin hit the news, Peter Swift, an amateur historian, contacted me to say he believed there had been a village on this site centuries before the castle was built. Just by chance, the team found some old maps and documents in our library, which showed 500-year-old drawings of ruined buildings on the grassy area between the outer stone walls of the castle and the river. We knew then we were on to something.",
        },
        {
          text: "Over the three summers the team has been here, we've found the remains of several buildings and more broken pots than you can count. Normally, you'd expect to find brooches and other jewellery, but we're still waiting to uncover any such items. The people who once lived here were skilled at making tools from animal bones, as you'll see when you visit the exhibition. Besides the discovery of the village, we've also found evidence of human activity on the other side of the river. No other houses or huts so far, but we can see the borders of an ancient field system. At one point, we found a long wall and thought it was an ancient palace, but it turned out to be a modern wall.",
        },
        {
          text: "This summer's work will end soon, but we'll be back next summer. In the meantime, we're putting on a series of guided tours for school groups this autumn. Oh, and maybe you saw the TV documentary about our project that suggested the objects we found are going to the town's museum, but we don't know that for sure yet.",
        },
        {
          text: "When you enter the site, please make sure you keep to the paths at all times. There are a few other things — the highlights of the site, if you like — that I want to mention. Take a look at the map: our present location is marked at the bottom.",
        },
        {
          text: "This year we've identified the foundations of an ancient bridge, and it's really exciting today because a team of divers are in the river searching for lost objects. To reach the bridge, take the main path ahead of you. Go straight on and keep going till the path bends to the left. You'll see a smaller track leading off to the right — follow that to take you to the river where the divers are.",
        },
        {
          text: "You might be interested to see the rubbish pit. This is very near the castle walls in the north-west corner of the site. It actually dates to the time of the castle and not the ancient village. We found oyster shells and fishbones and we assumed they were thrown from the castle kitchen above.",
        },
        {
          text: "One area we excavated in the first summer uncovered the site of a meeting hall. We knew it was an important building because it had two rows of post holes deep enough to support a large roof. It's the largest structure in a central area of the site next to the current excavation area.",
        },
        {
          text: "Last year, we discovered a fish pond in the ancient village. Normally, these were beside a river. The pond here is further away, though it's possible the river has moved slightly. Anyway, to get there from here, you turn right at the first information board you come to and follow the path into the trees. Before you come out of the trees, you'll see it on your right. If you reach the river, you've gone too far.",
        },
      ],
    },
    {
      part: 3,
      title: "Part 3 · Theatre Programmes Project",
      audioStartSec: 965,
      groups: [
        {
          kind: "mcq",
          title: "Questions 21–26",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 21,
              text: "Finn was pleased to discover that their topic",
              options: [
                { key: "A", label: "was not familiar to their module leader." },
                { key: "B", label: "had not been chosen by other students." },
                { key: "C", label: "did not prove to be difficult to research." },
              ],
              answer: "B",
              why: "Finn: 'I'm glad we picked this subject. No one else on the course is doing the same as us.'",
            },
            {
              n: 22,
              text: "Maya says a mistaken belief about theatre programmes is that",
              options: [
                { key: "A", label: "theatres pay companies to produce them." },
                { key: "B", label: "few theatre-goers buy them nowadays." },
                { key: "C", label: "they contain far more adverts than previously." },
              ],
              answer: "A",
              why: "Finn confirms Maya's point: 'Contrary to what many people think, theatres don't hire people to do the programmes. In fact, companies buy the rights to publish programmes on the theatre's behalf...'",
            },
            {
              n: 23,
              text: "Finn was surprised that, in early British theatre, programmes",
              options: [
                { key: "A", label: "were difficult for audiences to obtain." },
                { key: "B", label: "were given out free of charge." },
                { key: "C", label: "were seen as a kind of contract." },
              ],
              answer: "C",
              why: "Finn: 'I hadn't realised that if the programme named a famous actor, that's who the public expected to perform. And if that didn't happen, people accused the theatre of breaking their agreement with the audience.'",
            },
            {
              n: 24,
              text: "Maya feels their project should include an explanation of why companies of actors",
              options: [
                { key: "A", label: "promoted their own plays." },
                { key: "B", label: "performed plays outdoors." },
                { key: "C", label: "had to tour with their plays." },
              ],
              answer: "A",
              why: "Maya explains that because many people were illiterate, programmes had limited advertising value, so actors 'paraded around the streets in their costumes, beating drums and announcing their upcoming performances.'",
            },
            {
              n: 25,
              text: "Finn and Maya both think that, compared to nineteenth-century programmes, those from the eighteenth century",
              options: [
                { key: "A", label: "were more original." },
                { key: "B", label: "were more colourful." },
                { key: "C", label: "were more informative." },
              ],
              answer: "C",
              why: "Maya: '18th-century programmes were superior because they told the theatre-goers so many things, including about the actors.' Finn: 'And about the writer, the plot, and sometimes the history of the play.'",
            },
            {
              n: 26,
              text: "Maya doesn't fully understand why, in the twentieth century,",
              options: [
                { key: "A", label: "very few theatre programmes were printed in the USA." },
                { key: "B", label: "British theatre programmes failed to develop for so long." },
                { key: "C", label: "theatre programmes in Britain copied fashions from the USA." },
              ],
              answer: "B",
              why: "Maya: 'What I don't really get is that after the war, they didn't go back to being more than one sheet or change in any way for over 25 years.'",
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 27–30",
          instructions:
            "What comment is made about the programme for each of the following shows? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.",
          boxTitle: "Comments about programme",
          questionsHeading: "Show",
          choices: [
            { key: "A", label: "Its origin is somewhat controversial." },
            { key: "B", label: "It is historically significant for a country." },
            { key: "C", label: "It was effective at attracting audiences." },
            { key: "D", label: "It is included in a recent project." },
            { key: "E", label: "It contains insights into the show." },
            { key: "F", label: "It resembles an artwork." },
          ],
          questions: [
            {
              n: 27,
              text: "Ruy Blas",
              answer: "F",
              why: "Maya: 'the programme looks very decorative — good enough to put in a frame on the wall. The images are just beautiful.'",
            },
            {
              n: 28,
              text: "Man of La Mancha",
              answer: "E",
              why: "Finn: 'it contains articles written by members of the theatre company, so we can learn how the production was created and the thoughts and feelings of the cast.'",
            },
            {
              n: 29,
              text: "The Tragedy of Jane Shore",
              answer: "B",
              why: "Maya: 'it's said to be the earliest surviving document to have been printed on Australia's first printing press.'",
            },
            {
              n: 30,
              text: "The Sailors' Festival",
              answer: "D",
              why: "Finn: 'It comes from the British Library's digitised collection of programmes that was started a few years ago.'",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Maya",
          text: "So, Finn, I've done as much as I can for our project on theatre programmes. How's your research coming along?",
        },
        {
          speaker: "Finn",
          text: "Okay, Maya. I didn't know theatre programmes are called playbills in the USA till I started looking into the topic. Even though I struggled to find many useful websites, I'm glad we picked this subject — no one else on the course is doing the same as us, although it is one of the research areas of the module convenor.",
        },
        {
          speaker: "Maya",
          text: "That might actually put some people off, I suppose. So anyway, I hadn't realised there are actually companies specialising in creating theatre programmes.",
        },
        {
          speaker: "Finn",
          text: "Yes, they're quite common nowadays. Contrary to what many people think, theatres don't hire people to do the programmes. In fact, companies buy the rights to publish programmes on the theatre's behalf and then make their money selling advertising space within the programme booklet.",
        },
        { speaker: "Maya", text: "It must be easier for theatres to do it that way." },
        {
          speaker: "Finn",
          text: "Yes. I remember reading something about programmes in early British theatre — it said that the cast was always very important.",
        },
        {
          speaker: "Maya",
          text: "Yeah, audiences were very familiar with leading actors and big names would draw huge crowds.",
        },
        {
          speaker: "Finn",
          text: "But I hadn't realised that if the programme named a famous actor, that's who the public expected to perform. And if that didn't happen, people accused the theatre of breaking their agreement with the audience. They would demand refunds, and if they didn't get them, there were riots.",
        },
        { speaker: "Maya", text: "Outrageous — that would never happen now." },
        {
          speaker: "Finn",
          text: "No, people are too polite, even when they're disappointed if the star of the show misses a performance.",
        },
        {
          speaker: "Maya",
          text: "We should definitely include that information about early audiences in our project. I also think it's important to mention that lots of ordinary people at that time were illiterate, so theatre programmes were of limited value in advertising plays. When a company of actors arrived in a town, they'd parade around the streets in their costumes, beating drums and announcing their upcoming performances.",
        },
        { speaker: "Finn", text: "Interesting. I couldn't imagine that happening now either." },
        {
          speaker: "Maya",
          text: "There's also an interesting comparison to make between 18th- and 19th-century programmes.",
        },
        {
          speaker: "Finn",
          text: "Wasn't it in the 19th century that theatre programmes started to resemble programmes today?",
        },
        {
          speaker: "Maya",
          text: "Yes. And unlike programmes from the 18th century, they always used colour and there was a greater variety of designs. But personally, I think 18th-century programmes were superior because they told the theatre-goers so many things, including about the actors.",
        },
        {
          speaker: "Finn",
          text: "And about the writer, the plot, and sometimes the history of the play.",
        },
        {
          speaker: "Maya",
          text: "That's right. What should we say about theatre programmes in the 20th century?",
        },
        {
          speaker: "Finn",
          text: "I reckon the most important thing is the dramatic change they underwent during World War II.",
        },
        { speaker: "Maya", text: "When the government imposed restrictions on the use of paper." },
        {
          speaker: "Finn",
          text: "Yeah, though that was only in the UK. In the USA, programmes — or rather playbills — continued to be published in the same format, while here in the UK, programmes became merely a single sheet of paper folded to create four pages for text.",
        },
        {
          speaker: "Maya",
          text: "What I don't really get is that after the war, they didn't go back to being more than one sheet or change in any way for over 25 years. I know there were paper shortages after the war, but only for five or ten years.",
        },
        { speaker: "Finn", text: "Hmm, strange." },
        {
          speaker: "Maya",
          text: "I've got some pictures of programmes we could include on the slides for our presentation.",
        },
        {
          speaker: "Finn",
          text: "I found a couple too, Maya. Let's go through and see what we think. Um, this is an old one for a play called Ruy Blas.",
        },
        {
          speaker: "Maya",
          text: "Never heard of that, though the programme looks very decorative — good enough to put in a frame on the wall. The images are just beautiful. Finn, what did you find?",
        },
        {
          speaker: "Finn",
          text: "I've got some pages from a programme for Man of La Mancha. I thought this was a good programme to show — not because of the pictures, but because it contains articles written by members of the theatre company, so we can learn how the production was created and the thoughts and feelings of the cast.",
        },
        {
          speaker: "Maya",
          text: "Good. I've got a copy of a programme that's now in a museum. It's for The Tragedy of Jane Shore, and it's said to be the earliest surviving document to have been printed on Australia's first printing press.",
        },
        {
          speaker: "Finn",
          text: "Oh, fantastic. Another programme to talk about is for The Sailors' Festival. It comes from the British Library's digitised collection of programmes that was started a few years ago. It already comprises over 200,000 programmes, which is amazing.",
        },
        { speaker: "Maya", text: "Huh — wish I'd known about it while I was doing my research!" },
      ],
    },
    {
      part: 4,
      title: "Part 4 · Inclusive Design",
      audioStartSec: 1412,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Inclusive design",
          sections: [
            {
              heading: "Definition",
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "Designing products that can be accessed by a diverse range of people without the need for any ____",
                  answer: ["adaptation"],
                  why: "'making sure products are accessible so that as many different types of people as possible can use them without any type of adaptation having to be made to the original design.'",
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "Not the same as universal design: that is design for everyone, including catering for people with ____ problems.",
                  answer: ["cognitive"],
                  why: "'Universal design aims to make products that work for everyone and that includes considering the needs of people who have cognitive difficulties.'",
                },
              ],
            },
            {
              heading: "Examples of inclusive design",
              items: [
                {
                  kind: "gap",
                  n: 33,
                  text: "____ which are adjustable, avoiding back or neck problems",
                  answer: ["desks"],
                  why: "'In workplaces, it is common to see desks which can be adjusted to suit people of different heights or for wheelchair users ... avoiding back or neck problems.'",
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "____ in public toilets which are easier to use",
                  answer: ["taps"],
                  why: "'in the public toilets of countless hotels, airports, and offices. Taps that you activate by sensor require no pressing or twisting movements.'",
                },
                { kind: "text", text: "To assist the elderly:" },
                {
                  kind: "gap",
                  n: 35,
                  text: "– designers avoid using ____ in interfaces",
                  answer: ["blue"],
                  why: "'we also become worse at distinguishing between similar colours, in particular shades of blue, which is why software designers rarely create interfaces with this colour.'",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "– people can make commands using a mouse, keyboard or their ____",
                  answer: ["voice"],
                  why: "'This can also affect their ability to use a mouse or keyboard. So, voice access is now a routine way of making commands.'",
                },
              ],
            },
            {
              heading: "Impact of non-inclusive designs",
              items: [
                { kind: "text", text: "Access: loss of independence for disabled people." },
                { kind: "text", text: "Safety:" },
                {
                  kind: "gap",
                  n: 37,
                  text: "– Seatbelts are especially problematic for ____ women.",
                  answer: ["pregnant"],
                  why: "'This has safety implications for all women, particularly those who are pregnant, as the seatbelts worn by the dummy are not adapted to accommodate them.'",
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "– PPE jackets are often unsuitable because of the size of women's ____.",
                  answer: ["shoulders"],
                  why: "'women can be tall and still have much smaller shoulders than the average man.'",
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "– PPE for female ____ officers dealing with emergencies is the worst.",
                  answer: ["police"],
                  why: "'this problem was worst in the emergency services, particularly the police.'",
                },
                { kind: "text", text: "Comfort in the workplace:" },
                {
                  kind: "gap",
                  n: 40,
                  text: "– The ____ in offices is often too low for women.",
                  answer: ["temperature"],
                  why: "'There is a standard setting for air conditioning to be at a temperature of 21°C designed to suit men.'",
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "It's only relatively recently that designers have become aware of the need to be inclusive when designing products. But what does that mean exactly? Well, it simply means designing products that span economic, social, and cultural barriers. It means making sure products are accessible so that as many different types of people as possible can use them without any type of adaptation having to be made to the original design.",
        },
        {
          text: "Inclusive design is often linked with universal design, although they are not quite the same thing. Universal design aims to make products that work for everyone, and that includes considering the needs of people who have cognitive difficulties, which can present quite a challenge.",
        },
        {
          text: "Today, examples of successful inclusive design can be seen all around us. In workplaces, it is common to see desks which can be adjusted to suit people of different heights or for wheelchair users. This still isn't always the case, however, and is one reason why office workers often suffer from back or neck problems. You'll find another example in the public toilets of countless hotels, airports, and offices: taps that you activate by sensor require no pressing or twisting movements. These are not only more hygienic, they're also easier for people with dexterity or mobility issues.",
        },
        {
          text: "The tech industry has been criticised in the past for focusing too much on young consumers, though this is changing. Many products are now designed with the elderly in mind. For example, it's well known that vision declines with age and that we also become worse at distinguishing between similar colours, in particular shades of blue, which is why software designers rarely create interfaces with this colour. Motor skills also decline with age, and some people have difficulty doing everyday things like picking up a cup or opening a door. This can also affect their ability to use a mouse or keyboard, so voice access is now a routine way of making commands.",
        },
        {
          text: "It's worth looking at the problems non-inclusive designs cause when not enough consideration is given to a range of users, as it can have a serious impact on people's lives. Access is one obvious example because it has such a huge impact on disabled people's independence. Not being able to access public transport because buses or trains are not wheelchair-friendly means many disabled people can't go out unless someone goes with them.",
        },
        {
          text: "Safety is another issue. Inexplicably, most cars are still crash-tested using a dummy based on an average-sized male. This has safety implications for all women, particularly those who are pregnant, as the seatbelts worn by the dummy are not adapted to accommodate them.",
        },
        {
          text: "Over the past 100 years, workplaces in the UK have on the whole become considerably safer. Employers are legally required to provide well-maintained personal protective equipment, or PPE — anything from goggles to full bodysuits — to workers who need it free of charge. Yet most PPE is designed to fit men. A recent report found that employers often think that when it comes to female workers, all they need to do to comply with this legal requirement is to buy jackets, for example, designed for a small man. The problem with this is that women can be tall and still have much smaller shoulders than the average man. Ill-fitting PPE such as high-vis jackets, vests, and body armour can put women at risk. The report found that 95% of women said that their PPE often hampered their work and that this problem was worst in the emergency services, particularly the police.",
        },
        {
          text: "Another problem is related to comfort at work. A very common scenario in offices in summertime is to see women wrapped in blankets or wearing sweaters while the air conditioning is on high; meanwhile, the men are in shorts and T-shirts. This is due to differences in metabolic rates for men and women. There is a standard setting for air conditioning to be at a temperature of 21°C designed to suit men, and in most modern offices it's not possible to turn the air conditioning up or down. This means that many offices which mainly employ women are wasting energy by having the air conditioning set too cold. As you can see from the examples I've just mentioned, there are serious consequences for designs which don't consider the needs of all users.",
        },
      ],
    },
  ],
};
