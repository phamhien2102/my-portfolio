import type { OfficialListening } from "../types";

export const cam21Test3Listening: OfficialListening = {
  audioSrc: "/ielts/cam21/test-3.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Ferry to Shetland Islands",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–10",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Ferry to Shetland Islands",
          sections: [
            {
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "Name of ferry company: ____ Ferries",
                  answer: ["Northern"],
                  why: "Paul says: \"There's only one — it's called Northern Ferries.\"",
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "Ferries depart seven times per ____ in summer",
                  answer: ["week"],
                  why: 'Paul explains: "there\'s only one ferry leaving every evening in summer anyway, seven days a week."',
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "Cost for four people with car: a little less than £ ____",
                  answer: ["250", "two hundred and fifty"],
                  why: 'Paul says: "four people and a car worked out at just under £250."',
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "Cancellation policy: receive a ____ (if cancelled a month in advance)",
                  answer: ["voucher"],
                  why: "Paul says: \"I don't think it's their policy to give refunds — just a voucher — which you can use at a later date. But you have to cancel a month in advance to get that.\"",
                },
              ],
            },
            {
              heading: "Advice",
              items: [
                {
                  kind: "gap",
                  n: 5,
                  text: "Cabins: book one with a ____ (luxury cabins have a TV)",
                  answer: ["window"],
                  why: 'Paul advises: "We booked too late to get a cabin with a window. They\'re more expensive but much nicer than the inner cabins."',
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "Bring snacks and ____ for the children",
                  answer: ["books"],
                  why: 'Because the onboard wifi is poor, Paul says: "So it\'s best to bring some books for them."',
                },
                {
                  kind: "gap",
                  n: 7,
                  text: "A ____ is required for the dog kennels",
                  answer: ["blanket"],
                  why: 'Paul says: "The kennels on board are OK — they\'re quite big — you just need to provide a blanket."',
                },
                {
                  kind: "gap",
                  n: 8,
                  text: "Try to see ____ in the morning",
                  answer: ["dolphins"],
                  why: 'Paul recalls: "in the morning keeping a lookout for dolphins — we saw loads."',
                },
                {
                  kind: "gap",
                  n: 9,
                  text: "If time, visit ____ Castle",
                  answer: ["Drum"],
                  why: 'Paul says they visited "Drum Castle", spelt like the musical instrument.',
                },
                {
                  kind: "gap",
                  n: 10,
                  text: "The ____ restaurant in a nearby village is recommended",
                  answer: ["Italian"],
                  why: 'Paul says: "We looked up restaurants in the area and found an Italian one in a village nearby."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "TAMMY",
          text: "You know when you went to the Shetland Islands last year, Paul? Did you go by ferry or did you fly?",
        },
        {
          speaker: "PAUL",
          text: "We went by ferry, Tammy. I prefer driving to flying — the journey feels like part of the holiday.",
        },
        { speaker: "TAMMY", text: "Mmm. Which ferry company did you use?" },
        {
          speaker: "PAUL",
          text: "There's only one — it's called Northern Ferries. The ferries all leave from Aberdeen.",
        },
        { speaker: "TAMMY", text: "How frequent are they?" },
        {
          speaker: "PAUL",
          text: "The service is pretty limited — there's only one ferry leaving every evening in summer anyway, seven days a week — I'm not sure about the winter months. They may only run on four or five days then.",
        },
        {
          speaker: "TAMMY",
          text: "OK. So it's an overnight trip. I quite like that idea. Leaving at night and waking up as you arrive on the island. Can you remember how much you paid for your tickets?",
        },
        {
          speaker: "PAUL",
          text: "They were really cheap and four people and a car worked out at just under £250.",
        },
        {
          speaker: "TAMMY",
          text: "Really? I was expecting it to be more like £400 during the peak season.",
        },
        {
          speaker: "PAUL",
          text: "So was I. It's great value. It's a good idea to book in advance because I think they get booked up quite quickly — especially during the school holidays.",
        },
        {
          speaker: "TAMMY",
          text: "Yes, I suppose so. I'm just not 100% sure of our plans yet. What if I had to cancel?",
        },
        {
          speaker: "PAUL",
          text: "That could be a problem. I don't think it's their policy to give refunds — just a voucher — which you can use at a later date. But you have to cancel a month in advance to get that.",
        },
        { speaker: "TAMMY", text: "Right. Well we need to make up our minds quickly then." },
        {
          speaker: "PAUL",
          text: "You'd want to book a cabin too. We booked too late to get a cabin with a window. They're more expensive but much nicer than the inner cabins. You don't have to book a cabin at all but I think it's worth paying for. They also have luxury cabins, which are only for two people and have a TV — but I wouldn't bother with those.",
        },
        { speaker: "TAMMY", text: "No, I agree." },
        {
          speaker: "PAUL",
          text: "The only other thing I can think of is to make sure you bring snacks for the kids. The selection on board is quite limited and not that healthy either.",
        },
        { speaker: "TAMMY", text: "Mmm. What about wifi on board? Is that any good?" },
        { speaker: "PAUL", text: "Not really. So it's best to bring some books for them." },
        {
          speaker: "TAMMY",
          text: "OK. We may need to bring the dog if I can't get anyone to look after him.",
        },
        {
          speaker: "PAUL",
          text: "We brought ours and it was fine. The kennels on board are OK — they're quite big — you just need to provide a blanket.",
        },
        { speaker: "TAMMY", text: "Uhuh. Sounds good." },
        {
          speaker: "PAUL",
          text: "It was all very easy really — and it was quite an adventure for the kids. They loved being on the sea at night and in the morning keeping a lookout for dolphins — we saw loads.",
        },
        { speaker: "TAMMY", text: "Oh, the kids would love that!" },
        {
          speaker: "PAUL",
          text: "One other thing. We arrived in Aberdeen hours before the ferry was due to leave so we decided to go somewhere else rather than hang around at the port for so long.",
        },
        { speaker: "TAMMY", text: "Where did you go?" },
        { speaker: "PAUL", text: "Drum Castle." },
        { speaker: "TAMMY", text: "I've never heard of it. Is that spelt like the instrument?" },
        {
          speaker: "PAUL",
          text: "Yeah. It's really worth visiting. It's got an impressive tower and beautiful gardens and ancient woodland.",
        },
        { speaker: "TAMMY", text: "Sounds lovely. Does it have a restaurant?" },
        {
          speaker: "PAUL",
          text: "It's only got a coffee shop — no restaurant. We looked up restaurants in the area and found an Italian one in a village nearby. I can check the name of it for you if you're interested.",
        },
        { speaker: "TAMMY", text: "Oh thanks Paul, that would be great." },
      ],
    },
    {
      part: 2,
      title: "Starting a street food business",
      audioStartSec: 430,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 11 and 12",
          instructions: "Choose TWO letters, A–E.",
          numbers: [11, 12],
          prompt: "Which TWO explanations for the popularity of street food are given?",
          options: [
            { key: "A", label: "low price" },
            { key: "B", label: "locally sourced" },
            { key: "C", label: "freshly made" },
            { key: "D", label: "convenience" },
            { key: "E", label: "unusual food" },
          ],
          answers: ["C", "E"],
          why: 'Jon explains that people like "trying something they can\'t get anywhere else" (E) and "seeing food prepared in front of them and which hasn\'t come straight out of a freezer" (C). Cheapness and convenience describe fast food, not street food.',
        },
        {
          kind: "mcq2",
          title: "Questions 13 and 14",
          instructions: "Choose TWO letters, A–E.",
          numbers: [13, 14],
          prompt: "Which TWO places are recommended for new street food businesses?",
          options: [
            { key: "A", label: "music festivals" },
            { key: "B", label: "food markets" },
            { key: "C", label: "weddings" },
            { key: "D", label: "parties" },
            { key: "E", label: "parks" },
          ],
          answers: ["B", "E"],
          why: 'Jon recommends "Food markets" (interested customers and great feedback, B) and "your local park — fantastic" (E). Music festivals are too expensive and competitive, while parties and weddings are for once you are established.',
        },
        {
          kind: "mcq",
          title: "Questions 15 and 16",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 15,
              text: "What does the speaker say about getting equipment for a street food business?",
              options: [
                { key: "A", label: "High quality equipment is a good investment." },
                { key: "B", label: "It's best to buy second-hand equipment." },
                { key: "C", label: "Renting equipment can be cheap." },
              ],
              answer: "B",
              why: "Jon says: \"I'd try to get things like hobs and fridges second hand if you can. You can replace them with better quality stuff if your business takes off. Renting... you'll end up spending more money.\"",
            },
            {
              n: 16,
              text: "What advice is given about creating a product for a street food business?",
              options: [
                { key: "A", label: "Provide information about the ingredients." },
                { key: "B", label: "It is important to have an original product." },
                { key: "C", label: "The presentation is an important factor." },
              ],
              answer: "C",
              why: "Jon emphasises how you serve the food: \"It's got to be easy to eat and look attractive or customers won't come back.\"",
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 17–20",
          instructions:
            "What problem did the owners of each of the following street food businesses experience? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 17–20.",
          boxTitle: "Problems",
          choices: [
            { key: "A", label: "Some ingredients were too expensive." },
            { key: "B", label: "The meals took a long time to prepare." },
            { key: "C", label: "They had no money for marketing." },
            { key: "D", label: "It was difficult to get a permit to sell food." },
            { key: "E", label: "A competitor was selling similar food in their area." },
            { key: "F", label: "They worked very long hours." },
          ],
          questionsHeading: "Street food businesses",
          questions: [
            {
              n: 17,
              text: "Thai Basil",
              answer: "F",
              why: "They worked until midnight in a restaurant all week and ran their food truck at markets on their days off, leaving no work-life balance.",
            },
            {
              n: 18,
              text: "Basque",
              answer: "A",
              why: "It was hard to make a profit because the price of fish needed for their dishes was so high.",
            },
            {
              n: 19,
              text: "Lou's kitchen",
              answer: "B",
              why: "Their complicated made-to-order salads left customers queueing for over 15 minutes and losing patience.",
            },
            {
              n: 20,
              text: "Chip Chop",
              answer: "D",
              why: "Their beach venue required a special licence, which proved too complicated to obtain.",
            },
          ],
        },
      ],
      transcript: [
        {
          text: "Good evening everyone. My name's Jon and I run Veg Out, a street food business selling vegan food. Since 2012 I've been travelling all around the country cooking vegan food in my converted van and selling it at all kinds of outdoor events. I'm here to give you some advice based on my experience.",
        },
        {
          text: "The good news is that there's never been a better time to start your own street food business. Street food continues to grow in popularity. I think there are a couple of reasons for this. The first is that street food is a reaction against fast food. Street food ranges from high quality burgers to vegan curries and everything in between. But while fast food is cheap and easy to find, it's not particularly good for you. It's also the same everywhere. What you get with street food on the other hand is something different. People like the idea of trying something they can't get anywhere else. They also like seeing food prepared in front of them and which hasn't come straight out of a freezer.",
        },
        {
          text: "You need to think about the best place to sell your street food. People always think music festivals are an obvious place to start but the cost of renting a space can be huge. And there's always a lot of competition. Food markets, on the other hand, are great because customers are always really interested in food and give great feedback. And if you can get a spot in your local park — fantastic. Usually very relaxed but with lots of customers passing by. Once you get established you'll start getting asked to do parties — which can be really challenging but lots of fun. Having street food at weddings has become quite fashionable too — but you need to really know what you're doing as everything needs to be perfect.",
        },
        {
          text: "Setting up a street food business costs a lot less than opening a restaurant or cafe but you'll have to buy some basic equipment. I'd try to get things like hobs and fridges second hand if you can. You can replace them with better quality stuff if your business takes off. Renting is another option but you'll end up spending more money rather than saving it.",
        },
        {
          text: "You've probably got a good idea about the food you're planning to sell. I expect you've done some research to find out if anyone else is selling a similar product. And you'll have thought about any possible allergies to nuts or eggs etc. But there's one thing people don't always think about and that's how you're going to serve it. On a plate? In a bag? Will you provide a fork? Will it all be easily recyclable or reusable? It's got to be easy to eat and look attractive or customers won't come back.",
        },
        {
          text: "Once you get started, you should be prepared for things to go wrong. Every business faces problems and here are a few examples from street food businesses that I know.",
        },
        {
          text: "My friends who run Thai Basil started by juggling their street food business with their day jobs in a restaurant. Their work-life balance was non-existent as they were working til midnight in the restaurant all week and then took their food truck to markets on their days off.",
        },
        {
          text: "The owners of Basque found it was hard to make a profit because the price of fish — essential for some of their dishes — was so high. And it was hard to charge customers a lot more for those dishes. So they had to stop focussing on fish dishes and include more vegetarian food.",
        },
        {
          text: "The owners of Lou's kitchen were making salads to order from their van and some of their dishes were quite complicated. At one of their first events they ended up with people standing in a long queue for more than 15 minutes — and many of them lost patience. So make sure whatever you offer can be served quickly and efficiently.",
        },
        {
          text: "The owners of Chip Chop had found a perfect venue near a beach where there weren't any other street food trucks. But what they hadn't realised was that they'd need a special licence — which individual businesses don't need at markets or festivals. It was a complicated process and in the end they gave up.",
        },
      ],
    },
    {
      part: 3,
      title: "Sustainable and ethical fashion",
      audioStartSec: 834,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 21 and 22",
          instructions: "Choose TWO letters, A–E.",
          numbers: [21, 22],
          prompt:
            "Which TWO points do the speakers make about the terms 'ethical' and 'sustainable' fashion?",
          options: [
            { key: "A", label: "Their definitions keep changing." },
            { key: "B", label: "People think they mean the same thing." },
            { key: "C", label: "The term 'eco-friendly' is preferable." },
            { key: "D", label: "They are often used imprecisely." },
            { key: "E", label: "Companies should avoid using them on clothing labels." },
          ],
          answers: ["B", "D"],
          why: 'Maddy says "most people use these terms interchangeably" (B) and adds that companies "are often deliberately vague... and don\'t provide enough information" (D).',
        },
        {
          kind: "mcq2",
          title: "Questions 23 and 24",
          instructions: "Choose TWO letters, A–E.",
          numbers: [23, 24],
          prompt: "Which TWO claims about wool production do the speakers disagree with?",
          options: [
            { key: "A", label: "Sheep are generally well-treated." },
            { key: "B", label: "Wool is easy to recycle." },
            { key: "C", label: "Wool is a long-lasting fabric." },
            { key: "D", label: "Wool production involves few chemicals." },
            { key: "E", label: "Sheep do less environmental damage than other livestock." },
          ],
          answers: ["D", "E"],
          why: 'Maddy wasn\'t convinced by the claim that wool "doesn\'t use many chemicals — what about all the fungicides and insecticides used in sheep farming?" (D), and Ryan couldn\'t find evidence for "sheep farming being better for the environment than cattle farming" (E).',
        },
        {
          kind: "match",
          title: "Questions 25–30",
          instructions:
            "What comment do the speakers make about each of the following semi-synthetic fabrics? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.",
          boxTitle: "Comments",
          choices: [
            { key: "A", label: "The production process is fuel efficient." },
            { key: "B", label: "It is the least sustainable of alternative fabrics." },
            { key: "C", label: "Production costs are high." },
            { key: "D", label: "It provides additional health benefits." },
            { key: "E", label: "It is not durable in the long-term." },
            { key: "F", label: "It needs to be produced in a certain way to be sustainable." },
            { key: "G", label: "Chemicals required for production can be reused." },
            { key: "H", label: "This is from a wholly sustainable source." },
          ],
          questionsHeading: "Semi-synthetic fabrics",
          questions: [
            {
              n: 25,
              text: "Lyocell",
              answer: "G",
              why: 'Ryan says: "Over 99% of dissolving agents used in the manufacturing process are used again."',
            },
            {
              n: 26,
              text: "Cupro",
              answer: "B",
              why: "Because of pollution reports, Ryan agrees: \"It doesn't compare favourably with all the other sustainable fabrics we've looked at.\"",
            },
            {
              n: 27,
              text: "Bamboo",
              answer: "F",
              why: 'Maddy notes: "it was only organic bamboo that\'s truly sustainable", whereas conventional bamboo manufacturing is chemically intensive.',
            },
            {
              n: 28,
              text: "EcoVero",
              answer: "A",
              why: 'Ryan says manufacturing "takes up half as much energy as conventional fabrics."',
            },
            {
              n: 29,
              text: "Cork",
              answer: "H",
              why: "Cork trees are renewable, harvesting is good for the trees, and there are no downsides to using this source at all.",
            },
            {
              n: 30,
              text: "Hemp",
              answer: "D",
              why: 'Ryan notes that clothes made from hemp "protect the wearer from the sun and it\'s also antibacterial."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "MADDY",
          text: "Shall we go through our research for our sustainable fashion project?",
        },
        { speaker: "RYAN", text: "Good idea. I think I've done enough reading now." },
        {
          speaker: "MADDY",
          text: "Me too. I've learnt such a lot about what sustainability actually means.",
        },
        {
          speaker: "RYAN",
          text: "Mmm, same for me with ethical fashion. I didn't really appreciate the difference between that and sustainable fashion before doing this research.",
        },
        {
          speaker: "MADDY",
          text: "I know — most people use these terms interchangeably — but in fact the difference is quite distinct when you think about it. Sustainable relates to the environment and ethical relates more to the way workers or animals are treated.",
        },
        {
          speaker: "RYAN",
          text: "I totally understand why people get confused, though. There are so many other terms used — like 'eco-friendly', which is actually quite meaningless.",
        },
        {
          speaker: "MADDY",
          text: "And the way companies use these terms when describing their products doesn't help. They're often deliberately vague, I think, and don't provide enough information about how their products are made.",
        },
        { speaker: "RYAN", text: "Yes." },
        {
          speaker: "RYAN",
          text: "It was interesting to read about the debates surrounding wool production and how ethical and sustainable that is. It's generally considered to be sustainable because it's a natural product.",
        },
        {
          speaker: "MADDY",
          text: "And it also lasts a long time and can be recycled. All very positive. But I wasn't convinced by the argument that wool production is sustainable because it doesn't use many chemicals — what about all the fungicides and insecticides used in sheep farming?",
        },
        {
          speaker: "RYAN",
          text: "Good point. And I couldn't find any evidence for the claim about sheep farming being better for the environment than cattle farming.",
        },
        {
          speaker: "MADDY",
          text: "No — they're both really bad. I read different reports about how unethical it is to even shear sheep. Some people say it's cruel but as long as the sheep are kept in good condition I can't see anything wrong with it.",
        },
        { speaker: "RYAN", text: "Me neither." },
        {
          speaker: "RYAN",
          text: "Shall we talk about some of the semi-synthetic new fabrics now?",
        },
        { speaker: "MADDY", text: "OK, let's do that." },
        { speaker: "RYAN", text: "Let's start with Lyocell, I've been reading about that." },
        {
          speaker: "MADDY",
          text: "Yeah, that's the one produced from the pulp of eucalyptus trees, isn't it?",
        },
        {
          speaker: "RYAN",
          text: "Yes, and what happens with that is really impressive. Over 99% of dissolving agents used in the manufacturing process are used again.",
        },
        {
          speaker: "MADDY",
          text: "Yeah. Now, there are a few semi-synthetic fabrics that I'd never heard of. Like Cupro, for example.",
        },
        {
          speaker: "RYAN",
          text: "Made from byproducts of the cotton industry to create a kind of vegan silk.",
        },
        {
          speaker: "MADDY",
          text: "But I'm not sure how sustainable this really is as there are so many reports of pollution caused by the manufacturing process.",
        },
        {
          speaker: "RYAN",
          text: "Mmm. It doesn't compare favourably with all the other sustainable fabrics we've looked at, no.",
        },
        {
          speaker: "MADDY",
          text: "Bamboo is one fabric we're all familiar with. But I didn't know that it was only organic bamboo that's truly sustainable.",
        },
        {
          speaker: "RYAN",
          text: "Me neither. Apparently, the manufacturing process for a significant proportion of bamboo is chemically quite intensive — which obviously can be quite damaging.",
        },
        {
          speaker: "MADDY",
          text: "EcoVero is an example of a semi-synthetic fabric which is becoming really popular.",
        },
        {
          speaker: "RYAN",
          text: "Probably because manufacturing causes 50 percent fewer emissions and takes up half as much energy as conventional fabrics. That saves production costs as well as being better for the environment.",
        },
        {
          speaker: "MADDY",
          text: "That's true. I think demand for cork will continue to grow. It works really well in vegan shoes and bags.",
        },
        {
          speaker: "RYAN",
          text: "Mmm and it's the only fabric that's fundamentally sustainable — the cork trees it comes from are renewable and the product itself is both recyclable and biodegradable — which is unique.",
        },
        {
          speaker: "MADDY",
          text: "And the harvesting process is actually good for the trees. There are no downsides to using this source at all.",
        },
        {
          speaker: "MADDY",
          text: "Hemp is another really good sustainable fabric from a natural source.",
        },
        {
          speaker: "RYAN",
          text: "Yes. Did you know that clothes made from hemp protect the wearer from the sun and it's also antibacterial?",
        },
        {
          speaker: "MADDY",
          text: "No, I didn't. But I did read that it's quite hard to grow, so perhaps that's why it's not as common as you'd think.",
        },
        { speaker: "RYAN", text: "I'm sure that'll change." },
      ],
    },
    {
      part: 4,
      title: "Invasive species",
      audioStartSec: 1220,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Invasive species",
          sections: [
            {
              lead: "Definition: an animal or plant that causes harm to an environment after being introduced by humans. An invasive species can be a problem when it:",
              items: [
                { kind: "text", text: "eats native species." },
                {
                  kind: "gap",
                  n: 31,
                  text: "introduces a new ____.",
                  answer: ["disease"],
                  why: 'The lecturer says: "sometimes they may bring a disease with them, which native species have never faced before."',
                },
                { kind: "text", text: "takes food from native species." },
                {
                  kind: "gap",
                  n: 32,
                  text: "threatens an entire ____.",
                  answer: ["ecosystem"],
                  why: 'The lecturer says: "Species invasions are one of the biggest causes of damage in an ecosystem, actually putting its survival at risk."',
                },
              ],
            },
            {
              heading: "How invasive species spread",
              items: [
                {
                  kind: "gap",
                  n: 33,
                  text: "accidentally e.g. via people returning from their ____ or on cargo ships",
                  answer: ["holiday", "holidays"],
                  why: 'The lecturer gives the example: "when people who\'ve been on holiday in another country come back with, say, the seeds of plants on their clothes or shoes."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "intentionally e.g. for pest control, or as ____.",
                  answer: ["pets"],
                  why: 'The lecturer says humans deliberately move animals and plants "to use them to control pests on farms, or to be pets."',
                },
              ],
            },
            {
              heading: "Examples of invasive species",
              items: [
                {
                  kind: "gap",
                  n: 35,
                  text: "Rhinella marina (toads): were introduced to Australia from Hawaii in 1935 to eat a type of insect that was damaging the ____ plantations.",
                  answer: ["sugar"],
                  why: 'The lecturer says: "It was hoped that the toads would eat the grey-backed beetles responsible for destroying crops of sugar on many of the plantations."',
                },
                {
                  kind: "text",
                  text: "Rhinella marina failed to solve the problem, became widespread in the north of Australia, are poisonous for predators and reduce food for native frogs.",
                },
                {
                  kind: "text",
                  text: "Japanese knotweed plants were popular among 19th-century gardeners in the UK.",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "Rhododendron plants prevent ____ from reaching native plants.",
                  answer: ["light"],
                  why: 'The lecturer says rhododendrons "block out so much light that native wild flowers can\'t grow beneath them."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "Grey squirrels from N. America reduce sources of food for the UK's native red squirrels and spread a ____ that kills red squirrels.",
                  answer: ["virus"],
                  why: 'The lecturer says: "the grey squirrels carry a type of virus that is deadly to the red squirrels."',
                },
              ],
            },
            {
              heading: "Tackling invasive species",
              items: [
                {
                  kind: "gap",
                  n: 38,
                  text: "Monitoring helps us to understand the ____ of invasive species and the impact they have.",
                  answer: ["behaviour", "behavior"],
                  why: 'The lecturer says: "The first step in controlling invasive species is learning about the behaviour of new species coming into the country. Monitoring is an important part of this."',
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "Setting up a national ____ makes it easier to track them.",
                  answer: ["database"],
                  why: 'The lecturer says: "One effective way to keep track of invasive species is to create a database for the whole country."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "Asking the public to ____ and report them helps with monitoring.",
                  answer: ["photograph"],
                  why: 'The lecturer says: "They should be encouraged to photograph harmful species — because this helps with identification — and then to report when and where these were observed."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          text: "Today I'm going to talk about invasive species. Let me start by saying what an invasive species is and what it's not. Invasive species are any animal or plant that is introduced into an environment by humans, and which is then harmful to that environment. It's important to be clear that not all introduced species are invasive. Many introduced — or non-native — species thrive in new areas without posing any threat.",
        },
        {
          text: "In some cases, invasive species have changed the natural world beyond recognition, so let's look at the different ways they can be problematic. First of all, invasive species may eat native species, or sometimes they may bring a disease with them, which native species have never faced before and therefore have no defences against. Often the invasive species breed very quickly — which further adds to the problem of native species losing their sources of food. Species invasions are one of the biggest causes of damage in an ecosystem, actually putting its survival at risk.",
        },
        {
          text: "So, how do invasive species spread? Without a doubt, the biggest cause is human activity. This could be intentional, or it could be accidental, such as when people who've been on holiday in another country come back with, say, the seeds of plants on their clothes or shoes. Plants and animals, especially insects, arrive in or on the cargo of ships, and then escape into their new 'home'. But sometimes humans deliberately move animals and plants around the world, for example to use them to control pests on farms, or to be pets. This can go very wrong if those animals and plants move into wild settings and start breeding or begin growing in ways that weren't predicted.",
        },
        {
          text: "Let's now look at an example of an invasive species here in Australia: Rhinella marina is a species of toad that was deliberately introduced from Hawaii in 1935 as a form of biological control. It was hoped that the toads would eat the grey-backed beetles responsible for destroying crops of sugar on many of the plantations. At first, just a handful of toads were released by scientists into Queensland, but this number soon grew as other states followed suit. Within two years, 62,000 young toads had been released into the wild. The toads did nothing to protect the plantations, but they did reproduce rapidly and could soon be found all over the northern half of the country. The toads are poisonous at every stage of their life cycle, and anything that eats them will die.",
        },
        {
          text: "My second example regarding invasive species is the United Kingdom. Actually, there are more than three-thousand invasive species there, including some that are extremely common. Some invasive plants, such as Japanese knotweed, have had a devastating impact on parts of the UK. Gardeners in the nineteenth century considered it a beautiful ornamental plant — which it is, when it's kept under control — but it soon spread into the countryside and remains a problem even to this day as it's so hard to eradicate. Another invasive plant is rhododendrons, which can be found in UK parks and woodlands. Their introduction dates back to 1763, but they're now seen as harmful because they block out so much light that native wild flowers can't grow beneath them.",
        },
        {
          text: "And then there are grey squirrels, which are one invasive species almost everyone in the UK will have come across. They were brought to the UK from North America and introduced to private estates around the 1870s but are now found everywhere, from forests to city squares. Grey squirrels have outcompeted the smaller, native red squirrels. They both eat the same food, and the grey squirrels carry a type of virus that is deadly to the red squirrels. Red squirrel populations have collapsed, and there are only a handful of sites left in the UK where they're found.",
        },
        {
          text: "An important question for ecologists worldwide is, what can we do to tackle the problem of invasive species? The first step in controlling invasive species is learning about the behaviour of new species coming into the country. Monitoring is an important part of this, so that we can know if the new species begins to have a negative impact in its new environment. One effective way to keep track of invasive species is to create a database for the whole country. That way, all relevant authorities and agencies can share important information and take whatever action's needed. But the public also have a vital role to play in this process. They should be encouraged to photograph harmful species — because this helps with identification — and then to report when and where these were observed. But it's important to tell people not to destroy or even touch what they've found.",
        },
      ],
    },
  ],
};
