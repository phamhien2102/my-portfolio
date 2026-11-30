import type { OfficialListening } from "../types";

export const ap3Test1Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap3-test-1.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Hinchingbrooke Country Park",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–10",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Hinchingbrooke Country Park",
          sections: [
            {
              heading: "The park",
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "Area: ____ hectares",
                  answer: ["69", "sixty-nine", "sixty nine"],
                  why: 'Sally: "Altogether the park covers 170 acres, that\'s 69 hectares."',
                },
                {
                  kind: "text",
                  text: "Habitats: wetland, grassland and woodland",
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "Wetland: lakes, ponds and a ____",
                  answer: ["stream"],
                  why: 'Sally: "There are also several smaller ones, ponds and a stream that flows through the park."',
                },
                {
                  kind: "text",
                  text: "Wildlife includes birds, insects and animals",
                },
              ],
            },
            {
              heading: "Subjects studied in educational visits include",
              items: [
                {
                  kind: "gap",
                  n: 3,
                  text: "Science: Children look at ____ about plants, etc.",
                  answer: ["data"],
                  why: 'Sally: "Well, one focus is on science, where we help children to discover and study plants, trees and insects. They also collect and analyse data about the things they see."',
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "Geography: includes learning to use a ____ and compass",
                  answer: ["map"],
                  why: 'Sally: "The park is a great environment to learn and practise reading a map and using a compass to navigate around the park."',
                },
                {
                  kind: "text",
                  text: "History: changes in land use",
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "Leisure and tourism: mostly concentrates on the park's ____",
                  answer: ["visitors"],
                  why: 'John: "That focuses on your visitors, I would imagine." — Sally: "Yes, mostly."',
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "Music: Children make ____ with natural materials, and experiment with rhythm and speed.",
                  answer: ["sounds"],
                  why: 'Sally: "...here the children experiment with natural materials to create sounds and explore rhythm and tempo."',
                },
              ],
            },
            {
              heading: "Benefits of outdoor educational visits",
              items: [
                {
                  kind: "gap",
                  n: 7,
                  text: "They give children a feeling of ____ that they may not have elsewhere.",
                  answer: ["freedom"],
                  why: 'John: "I would imagine they get a sense of freedom that might not be a normal part of their lives." — Sally: "That\'s right."',
                },
                {
                  kind: "gap",
                  n: 8,
                  text: "Children learn new ____ and gain self-confidence.",
                  answer: ["skills"],
                  why: 'Sally: "...they can do things they didn\'t know they could do, and they develop new skills. This gives them greater self-confidence."',
                },
              ],
            },
            {
              heading: "Practical issues",
              items: [
                {
                  kind: "gap",
                  n: 9,
                  text: "Cost per child: £____",
                  answer: ["4.95", "£4.95"],
                  why: 'Sally: "If there are over 30, it costs £4.95 for each child who attends on the day."',
                },
                {
                  kind: "gap",
                  n: 10,
                  text: "Adults, such as ____, free",
                  answer: ["leaders"],
                  why: 'Sally: "There\'s no charge for leaders and other adults — as many as you want to bring."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Sally",
          text: "Good morning. Hinchingbrooke Country Park, Sally speaking. I'm one of the rangers.",
        },
        {
          speaker: "John",
          text: "Oh hello. My name's John Chapman, and I'm a teaching assistant at a local primary school. I've been asked to arrange a visit to the park for two of our classes.",
        },
        {
          speaker: "Sally",
          text: "OK. What would you like to know?",
        },
        {
          speaker: "John",
          text: "Well, I'm new to this area, so perhaps you could tell me something about the park first, please.",
        },
        {
          speaker: "Sally",
          text: "Of course. Altogether the park covers 170 acres, that's 69 hectares. There are three main types of habitat: wetland, grassland and woodland. The woods are well established and varied, with an oak plantation, and other areas of mixed species.",
        },
        {
          speaker: "John",
          text: "Right.",
        },
        {
          speaker: "Sally",
          text: "The wetland is quite varied, too. The original farmland was dug up around 40 years ago to extract gravel. Once this work was completed, the gravel pits filled with water, forming the two large lakes. There are also several smaller ones, ponds and a stream that flows through the park.",
        },
        {
          speaker: "John",
          text: "OK, so I suppose with these different habitats there's quite a variety of wildlife.",
        },
        {
          speaker: "Sally",
          text: "There certainly is — a lot of different species of birds and insects, and also animals like deer and rabbits.",
        },
        {
          speaker: "John",
          text: "And I understand you organise educational visits for school parties.",
        },
        {
          speaker: "Sally",
          text: "That's right. We can organise a wide range of activities and adapt them to suit all ages.",
        },
        {
          speaker: "John",
          text: "Can you give me some examples of the activities?",
        },
        {
          speaker: "Sally",
          text: "Well, one focus is on science, where we help children to discover and study plants, trees and insects. They also collect and analyse data about the things they see.",
        },
        {
          speaker: "John",
          text: "Uhuh.",
        },
        {
          speaker: "Sally",
          text: "Another focus is on geography. The park is a great environment to learn and practise reading a map and using a compass to navigate around the park.",
        },
        {
          speaker: "John",
          text: "Do you do anything connected with history?",
        },
        {
          speaker: "Sally",
          text: "Yes, we do. For instance, the children can explore how the use of the land has changed over time. Then there's leisure and tourism.",
        },
        {
          speaker: "John",
          text: "That focuses on your visitors, I would imagine.",
        },
        {
          speaker: "Sally",
          text: "Yes, mostly. The children find out about them, their requirements, the problems they may cause and how we manage these. And another subject we cover is music: here the children experiment with natural materials to create sounds and explore rhythm and tempo.",
        },
        {
          speaker: "John",
          text: "That must be fun!",
        },
        {
          speaker: "Sally",
          text: "Most children really enjoy it. And of course, all the activities are educational, too. Learning outside the classroom encourages children to be creative, and to explore and discover for themselves.",
        },
        {
          speaker: "John",
          text: "I would imagine they get a sense of freedom that might not be a normal part of their lives.",
        },
        {
          speaker: "Sally",
          text: "That's right. And very often the children discover that they can do things they didn't know they could do, and they develop new skills. This gives them greater self-confidence.",
        },
        {
          speaker: "John",
          text: "It sounds great. So, what about the practical side of it? How much does it cost for a full-day visit? We would expect to bring between 30 and 40 children.",
        },
        {
          speaker: "Sally",
          text: "If there are over 30, it costs £4.95 for each child who attends on the day. We invoice you afterwards, so you don't pay for children who can't come because of sickness, for example. There's no charge for leaders and other adults — as many as you want to bring.",
        },
        {
          speaker: "John",
          text: "That sounds very fair. Well, thanks for all the information. I'll need to discuss it with my colleagues, and I hope to get back to you soon to make a booking.",
        },
        {
          speaker: "Sally",
          text: "We'll look forward to hearing from you. Goodbye.",
        },
        {
          speaker: "John",
          text: "Goodbye, and thank you.",
        },
      ],
    },
    {
      part: 2,
      title: "Stanthorpe Twinning Association",
      audioStartSec: 473,
      groups: [
        {
          kind: "mcq",
          title: "Questions 11–15",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Stanthorpe Twinning Association",
          questions: [
            {
              n: 11,
              text: "During the visit to Malatte, in France, members especially enjoyed",
              options: [
                { key: "A", label: "going to a theme park." },
                { key: "B", label: "experiencing a river trip." },
                { key: "C", label: "visiting a cheese factory." },
              ],
              answer: "B",
              why: '"The theme park trip had to be cancelled, but we all had a great time on the final boat trip down the river — that was the real highlight."',
            },
            {
              n: 12,
              text: "What will happen in Stanthorpe to mark the 25th anniversary of the Twinning Association?",
              options: [
                { key: "A", label: "A tree will be planted." },
                { key: "B", label: "A garden seat will be bought." },
                { key: "C", label: "A footbridge will be built." },
              ],
              answer: "A",
              why: "\"In Malatte, they're planning to mark this by building a footbridge in the municipal park. We've been discussing what to do here and we've decided to plant a poplar tree in the museum gardens.\"",
            },
            {
              n: 13,
              text: "Which event raised most funds this year?",
              options: [
                { key: "A", label: "the film show" },
                { key: "B", label: "the pancake evening" },
                { key: "C", label: "the cookery demonstration" },
              ],
              answer: "B",
              why: '"Our pancake evening was well attended and made record profits. And everyone enjoyed the demonstration of French cookery, which was nearly as successful."',
            },
            {
              n: 14,
              text: "For the first evening with the French visitors host families are advised to",
              options: [
                { key: "A", label: "take them for a walk round the town." },
                { key: "B", label: "go to a local restaurant." },
                { key: "C", label: "have a meal at home." },
              ],
              answer: "C",
              why: "\"Don't try to do too much that first evening as they'll be tired, so have dinner in the house or garden rather than eating out.\"",
            },
            {
              n: 15,
              text: "On Saturday evening there will be the chance to",
              options: [
                { key: "A", label: "listen to a concert." },
                { key: "B", label: "watch a match." },
                { key: "C", label: "take part in a competition." },
              ],
              answer: "A",
              why: "\"On Saturday evening, we'll all meet up at the football club, where once again we'll have Toby Sharp and his band performing English and Scottish country songs.\"",
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 16–20",
          instructions:
            "Label the map below. Choose the correct letter, A–H, next to Questions 16–20.",
          imageSrc: "/ielts/official/ap3-test-1-listening-map.png",
          imageAlt: "Map of Farley House showing locations A to H",
          hideChoicesBox: true,
          choices: [
            { key: "A", label: "Location A" },
            { key: "B", label: "Location B" },
            { key: "C", label: "Location C" },
            { key: "D", label: "Location D" },
            { key: "E", label: "Location E" },
            { key: "F", label: "Location F" },
            { key: "G", label: "Location G" },
            { key: "H", label: "Location H" },
          ],
          questions: [
            {
              n: 16,
              text: "Farm shop",
              answer: "G",
              why: "\"...it's in the old stables, which is the first building you come to. They're built round a courtyard, and the shop's in the far corner on the left\" — Location G.",
            },
            {
              n: 17,
              text: "Disabled entry",
              answer: "C",
              why: '"The main entrance to the house has a lot of steps so you might want to use the disabled entry. This is on the far side of the house from the car park" — Location C.',
            },
            {
              n: 18,
              text: "Adventure playground",
              answer: "B",
              why: '"That\'s at the northern end of the larger lake, in a bend on the path that leads to the lake" — Location B.',
            },
            {
              n: 19,
              text: "Kitchen gardens",
              answer: "D",
              why: '"The kitchen gardens are rectangular and surrounded by a wall. They\'re to the north-east of the house, quite near the smaller lake" — Location D.',
            },
            {
              n: 20,
              text: "The Temple of the Four Winds",
              answer: "A",
              why: '"Take the path from the car park and go past the western sides of the stables and the house. Then when the path forks, take the right-hand path. Go up there with the woods on your left and the temple is right at the end" — Location A.',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Speaker",
          text: "It's great to see so many members of the Twinning Association here tonight. Since the twinning link between our two towns, Stanthorpe here in England and Malatte in France, was established, the relationship between the towns has gone from strength to strength.",
        },
        {
          text: "Last month, 25 members of the association from Stanthorpe spent a weekend in Malatte. Our hosts had arranged a great programme. We learned how cheese is produced in the region and had the chance to taste the products. The theme park trip had to be cancelled, but we all had a great time on the final boat trip down the river — that was the real highlight.",
        },
        {
          text: "This is a special year for the Association because it's 25 years since we were founded. In Malatte, they're planning to mark this by building a footbridge in the municipal park. We've been discussing what to do here and we've decided to plant a poplar tree in the museum gardens. We considered buying a garden seat to put there, but the authorities weren't happy with that idea.",
        },
        {
          text: "In terms of fundraising to support our activities, we've done very well. Our pancake evening was well attended and made record profits. And everyone enjoyed the demonstration of French cookery, which was nearly as successful. Numbers for our film show were limited because of the venue so we're looking for somewhere bigger next year.",
        },
        {
          text: "We're looking forward to welcoming our French visitors here next week, and I know that many of you here will be hosting individuals or families. The coach from France will arrive at 5 pm on Friday. Don't try to do too much that first evening as they'll be tired, so have dinner in the house or garden rather than eating out. The weather looks as if it'll be OK so you might like to plan a barbecue. Then the next morning's market day in town, and that's always a good place to stroll round.",
        },
        {
          text: "On Saturday evening, we'll all meet up at the football club, where once again we'll have Toby Sharp and his band performing English and Scottish country songs. Toby will already be well known to many of you as last year he organised our special quiz night and presented the prizes.",
        },
        {
          text: "Now on Sunday, we'll be taking our visitors to Farley House. You may not all be familiar with it, so here's a map to help you. You can see the car park at the bottom of the map. There's an excellent farm shop in the grounds where our visitors can buy local produce — it's in the old stables, which is the first building you come to. They're built round a courtyard, and the shop's in the far corner on the left. There's also a small café on the right as you go in.",
        },
        {
          text: "I know that one or two of our visitors may not be all that mobile. The main entrance to the house has a lot of steps so you might want to use the disabled entry. This is on the far side of the house from the car park.",
        },
        {
          text: "Children will probably be most interested in the adventure playground. That's at the northern end of the larger lake, in a bend on the path that leads to the lake. There's lots for children to do there.",
        },
        {
          text: "There are a number of lovely gardens near the house. The kitchen gardens are rectangular and surrounded by a wall. They're to the north-east of the house, quite near the smaller lake. They're still in use and have a great collection of fruit and vegetables.",
        },
        {
          text: "The Temple of the Four Winds is a bit more of a walk — but it's worth it. Take the path from the car park and go past the western sides of the stables and the house. Then when the path forks, take the right-hand path. Go up there with the woods on your left and the temple is right at the end. There are great views over the whole area.",
        },
      ],
    },
    {
      part: 3,
      title: "Food Projects and Food Trends",
      audioStartSec: 910,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 21 and 22",
          instructions: "Choose TWO letters, A–E.",
          numbers: [21, 22],
          prompt: "Which TWO things did Colin find most satisfying about his bread reuse project?",
          options: [
            { key: "A", label: "receiving support from local restaurants" },
            { key: "B", label: "finding a good way to prevent waste" },
            { key: "C", label: "overcoming problems in a basic process" },
            { key: "D", label: "experimenting with designs and colours" },
            { key: "E", label: "learning how to apply 3-D printing" },
          ],
          answers: ["B", "D"],
          why: "Colin enjoyed playing around with 'different patterns for the biscuits and finding how I could add fruit and vegetables to make them a more appetising colour' (D), and agreed with Marie that it was a great feeling 'to make something appetising out of bits of old bread that would've been thrown away otherwise' (B). He had used 3-D printing before (not E), found the basic process straightforward (not C), and has not contacted local restaurants yet (not A).",
        },
        {
          kind: "mcq2",
          title: "Questions 23 and 24",
          instructions: "Choose TWO letters, A–E.",
          numbers: [23, 24],
          prompt:
            "Which TWO ways do the students agree that touch-sensitive sensors for food labels could be developed in future?",
          options: [
            { key: "A", label: "for use on medical products" },
            { key: "B", label: "to show that food is no longer fit to eat" },
            { key: "C", label: "for use with drinks as well as foods" },
            { key: "D", label: "to provide applications for blind people" },
            { key: "E", label: "to indicate the weight of certain foods" },
          ],
          answers: ["A", "E"],
          why: "Showing whether food or drink is fit to eat and helping visually impaired people are already current features of the label (not B, C, D). For future development, Marie suggests 'drug storage in hospitals and pharmacies' (A) and Colin agrees ('Right') and adds indicating 'how many kilograms a joint of meat is' (E), which Marie agrees with ('Yes, there's all sorts of possibilities').",
        },
        {
          kind: "match",
          title: "Questions 25–30",
          instructions:
            "What is the students' opinion about each of the following food trends? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.",
          boxTitle: "Opinions",
          questionsHeading: "Food trends",
          choices: [
            { key: "A", label: "This is only relevant to young people." },
            { key: "B", label: "This may have disappointing results." },
            { key: "C", label: "This already seems to be widespread." },
            { key: "D", label: "Retailers should do more to encourage this." },
            { key: "E", label: "More financial support is needed for this." },
            { key: "F", label: "Most people know little about this." },
            { key: "G", label: "There should be stricter regulations about this." },
            { key: "H", label: "This could be dangerous." },
          ],
          questions: [
            {
              n: 25,
              text: "Use of local products",
              answer: "D",
              why: 'Marie: "...the shops are still full of imported foods." — Colin: "Yes, they need to be more proactive to address that."',
            },
            {
              n: 26,
              text: "Reduction in unnecessary packaging",
              answer: "G",
              why: 'Colin: "...just about everything you buy in supermarkets is still covered in plastic. The government needs to do something about it." — Marie: "Absolutely."',
            },
            {
              n: 27,
              text: "Gluten-free and lactose-free food",
              answer: "C",
              why: 'Marie: "Lots of people I know have been buying that type of food for years now." — Colin: "Yes, even if they haven\'t been diagnosed with an allergy."',
            },
            {
              n: 28,
              text: "Use of branded products related to celebrity chefs",
              answer: "B",
              why: 'Marie bought one once and "won\'t again", and Colin says the celebrity-chef spice mix he bought "didn\'t actually taste of anything".',
            },
            {
              n: 29,
              text: "Development of 'ghost kitchens' for takeaway food",
              answer: "F",
              why: "Marie: \"But people aren't aware of that — it's all kept very quiet.\" — Colin: \"So people don't realise the food's not actually from the restaurant?\"",
            },
            {
              n: 30,
              text: "Use of mushrooms for common health concerns",
              answer: "H",
              why: 'Marie: "Hmm. They might be taking a big risk there." — Colin: "Yes, it\'s hard to know which varieties are safe to eat."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Colin",
          text: "I haven't seen you for a bit, Marie.",
        },
        {
          speaker: "Marie",
          text: "No. I've been busy with my project.",
        },
        {
          speaker: "Colin",
          text: "You're making a vegan alternative to eggs, aren't you? Something that doesn't use animal products?",
        },
        {
          speaker: "Marie",
          text: "Yes. I'm using chickpeas. I had two main aims when I first started looking for an alternative to eggs, but actually I've found chickpeas have got more advantages.",
        },
        {
          speaker: "Colin",
          text: "Right.",
        },
        {
          speaker: "Marie",
          text: "But how about your project on reusing waste food — you were looking at bread, weren't you?",
        },
        {
          speaker: "Colin",
          text: "Yes. It's been hard work, but I've enjoyed it. The basic process was quite straightforward — breaking the stale bread down to a paste then reforming it.",
        },
        {
          speaker: "Marie",
          text: "But you were using 3-D printing, weren't you, to make the paste into biscuits?",
        },
        {
          speaker: "Colin",
          text: "Yeah, I'd used that before, but in this project, I had time to play around with different patterns for the biscuits and finding how I could add fruit and vegetables to make them a more appetising colour, and I was really pleased with what I managed to produce.",
        },
        {
          speaker: "Marie",
          text: "It must've been a great feeling to make something appetising out of bits of old bread that would've been thrown away otherwise.",
        },
        {
          speaker: "Colin",
          text: "It was. And I'm hoping that some of the restaurants in town will be interested in the biscuits. I'm going to send them some samples.",
        },
        {
          speaker: "Marie",
          text: "I came across something on the internet yesterday that might interest you. It was a company that's developed touch-sensitive sensors for food labels.",
        },
        {
          speaker: "Colin",
          text: "Mmm?",
        },
        {
          speaker: "Marie",
          text: "It's a special sort of label on the food package. When the label's smooth, the food is fresh and then when you can feel bumps on the label, that means the food's gone bad. It started off as a project to help visually impaired people know whether food was fit to eat or not.",
        },
        {
          speaker: "Colin",
          text: "Interesting. So just solid food?",
        },
        {
          speaker: "Marie",
          text: "No, things like milk and juice as well. But actually, I thought it might be really good for drug storage in hospitals and pharmacies.",
        },
        {
          speaker: "Colin",
          text: "Right. And coming back to food, maybe it'd be possible to use it for other things besides freshness. Like how many kilograms a joint of meat is, for example.",
        },
        {
          speaker: "Marie",
          text: "Yes, there's all sorts of possibilities.",
        },
        {
          speaker: "Colin",
          text: "I was reading an article about food trends predicting how eating habits might change in the next few years.",
        },
        {
          speaker: "Marie",
          text: "Oh — things like more focus on local products? That seems so obvious, but the shops are still full of imported foods.",
        },
        {
          speaker: "Colin",
          text: "Yes, they need to be more proactive to address that.",
        },
        {
          speaker: "Marie",
          text: "And somehow motivate consumers to change, yes.",
        },
        {
          speaker: "Colin",
          text: "One thing everyone's aware of is the need for a reduction in unnecessary packaging — but just about everything you buy in supermarkets is still covered in plastic. The government needs to do something about it.",
        },
        {
          speaker: "Marie",
          text: "Absolutely. It's got to change.",
        },
        {
          speaker: "Colin",
          text: "Do you think there'll be more interest in gluten- and lactose-free food?",
        },
        {
          speaker: "Marie",
          text: "For people with allergies or food intolerances? I don't know. Lots of people I know have been buying that type of food for years now.",
        },
        {
          speaker: "Colin",
          text: "Yes, even if they haven't been diagnosed with an allergy.",
        },
        {
          speaker: "Marie",
          text: "That's right. One thing I've noticed is the number of branded products related to celebrity chefs — people watch them cooking on TV and then buy things like spice mixes or frozen foods with the chef's name on ... I bought something like that once, but I won't again.",
        },
        {
          speaker: "Colin",
          text: "Yeah — I bought a ready-made spice mix for chicken which was supposed to be used by a chef I'd seen on television, and it didn't actually taste of anything.",
        },
        {
          speaker: "Marie",
          text: "Mm. Did the article mention 'ghost kitchens' used to produce takeaway food?",
        },
        {
          speaker: "Colin",
          text: "No. What are they?",
        },
        {
          speaker: "Marie",
          text: "Well, they might have the name of a restaurant, but actually they're a cooking facility just for delivery meals — the public don't ever go there. But people aren't aware of that — it's all kept very quiet.",
        },
        {
          speaker: "Colin",
          text: "So people don't realise the food's not actually from the restaurant?",
        },
        {
          speaker: "Marie",
          text: "Right.",
        },
        {
          speaker: "Colin",
          text: "Did you know more and more people are using all sorts of different mushrooms now, to treat different health concerns? Things like heart problems?",
        },
        {
          speaker: "Marie",
          text: "Hmm. They might be taking a big risk there.",
        },
        {
          speaker: "Colin",
          text: "Yes, it's hard to know which varieties are safe to eat.",
        },
      ],
    },
    {
      part: 4,
      title: "Céide Fields",
      audioStartSec: 1330,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Céide Fields",
          sections: [
            {
              items: [
                {
                  kind: "text",
                  text: "an important Neolithic archaeological site in the northwest of Ireland",
                },
              ],
            },
            {
              heading: "Discovery",
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "In the 1930s, a local teacher realised that stones beneath the bog surface were once ____.",
                  answer: ["walls"],
                  why: '"He noticed that when local people were digging in the bog, they were constantly hitting against what seemed to be rows of stones. He realised that these must be walls..."',
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "His ____ became an archaeologist and undertook an investigation of the site:",
                  answer: ["son"],
                  why: "\"It wasn't until 40 years later, when Patrick Caulfield's son Seamus, who had become an archaeologist by then, began to explore further.\"",
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "– a traditional method used by local people to dig for ____ was used to identify where stones were located",
                  answer: ["fuel"],
                  why: '"He inserted iron probes into the bog to map the formation of the stones, a traditional method which local people had always used for finding fuel buried in the bog..."',
                },
                {
                  kind: "text",
                  text: "– carbon dating later proved the site was Neolithic.",
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "Items are well preserved in the bog because of a lack of ____.",
                  answer: ["oxygen"],
                  why: '"Objects remain so well preserved in these conditions because of the acidity of the peat and the deficiency of oxygen."',
                },
              ],
            },
            {
              heading: "Neolithic farmers",
              items: [
                {
                  kind: "gap",
                  n: 35,
                  text: "Houses were ____ in shape and had a hole in the roof.",
                  answer: ["rectangular"],
                  why: '"These weren\'t round as people often assume, but rectangular with a small hole in the roof that allowed smoke to escape."',
                },
                {
                  kind: "text",
                  text: "Neolithic innovations include:",
                },
                {
                  kind: "text",
                  text: "– cooking indoors",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "– pots used for storage and to make ____.",
                  answer: ["lamps"],
                  why: '"...as well as for storing food, pots were filled with a small amount of fat and when this was set alight, they served as lamps."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "Each field at Céide was large enough to support a big ____.",
                  answer: ["family"],
                  why: '"Evidence from the Céide Fields suggests that each plot of land was of a suitable size to sustain an extended family."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "The fields were probably used to restrict the grazing of animals – no evidence of structures to house them during ____.",
                  answer: ["winter"],
                  why: '"This must have been a year-round activity as no structures have been found which would have been used to shelter animals in the winter."',
                },
              ],
            },
            {
              heading: "Reasons for the decline in farming",
              items: [
                {
                  kind: "gap",
                  n: 39,
                  text: "a decline in ____ quality",
                  answer: ["soil"],
                  why: '"The soil would have become less productive and led to the abandonment of farming."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "an increase in ____",
                  answer: ["rain"],
                  why: '"...the conditions became wetter as there was a lot more rain."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "For my presentation today, I'm going to talk about the Céide Fields in the northwest of Ireland, one of the largest Neolithic sites in the world. I recently visited this site and observed the work that is currently being done by a team of archaeologists there.",
        },
        {
          text: "The site was first discovered in the 1930s by a local teacher, Patrick Caulfield. He noticed that when local people were digging in the bog, they were constantly hitting against what seemed to be rows of stones. He realised that these must be walls and that they must be thousands of years old for them to predate the bog which subsequently grew over them.",
        },
        {
          text: "He wrote to the National Museum in Dublin to ask them to investigate, but no one took him seriously. It wasn't until 40 years later, when Patrick Caulfield's son Seamus, who had become an archaeologist by then, began to explore further. He inserted iron probes into the bog to map the formation of the stones, a traditional method which local people had always used for finding fuel buried in the bog for thousands of years. Carbon dating later proved that the site was over 5,000 years old and was the largest Neolithic site in Ireland.",
        },
        {
          text: "Thanks to the bog which covers the area, the remains of the settlement at Céide Fields, which is over 5,000 years old, are extremely well-preserved. A bog is 90 percent water; its soil is so saturated that when the grasses and heathers that grow on its surface die, they don't fully decay but accumulate in layers. Objects remain so well preserved in these conditions because of the acidity of the peat and the deficiency of oxygen. At least 175 days of rain a year are required for this to happen; this part of Ireland gets an average of 225 days.",
        },
        {
          text: "The Neolithic farmers at Céide would have enjoyed several centuries of relative peace and stability. Neolithic farmers generally lived in larger communities than their predecessors, with a number of houses built around a community building. As they lived in permanent settlements, Neolithic farmers were able to build bigger houses. These weren't round as people often assume, but rectangular with a small hole in the roof that allowed smoke to escape. This is one of many innovations and indicates that the Neolithic farmers were the first people to cook indoors. Another new technology that Neolithic settlers brought to Ireland was pottery. Fragments of Neolithic pots have been found in Céide and elsewhere in Ireland. The pots were used for many things; as well as for storing food, pots were filled with a small amount of fat and when this was set alight, they served as lamps.",
        },
        {
          text: "It's thought that the Céide Fields were mainly used as paddocks for animals to graze in. Evidence from the Céide Fields suggests that each plot of land was of a suitable size to sustain an extended family. They may have used a system of rotational grazing in order to prevent over-grazing and to allow for plant recovery and regrowth. This must have been a year-round activity as no structures have been found which would have been used to shelter animals in the winter.",
        },
        {
          text: "However, archaeologists believe that this way of life at Céide ceased abruptly. Why was this? Well, several factors may have contributed to the changing circumstances. The soil would have become less productive and led to the abandonment of farming. The crop rotation system was partly responsible for this as it would have been very intensive and was not sustainable. But there were also climatic pressures too. The farmers at Céide would have enjoyed a relatively dry period, but this began to change and the conditions became wetter as there was a lot more rain. It was these conditions that encouraged the bog to form over the area which survives today.",
        },
      ],
    },
  ],
};
