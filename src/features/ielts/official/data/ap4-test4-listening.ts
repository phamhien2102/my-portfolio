import type { OfficialListening } from "../types";

export const ap4Test4Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap4-test-4.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Job Details from Employment Agency",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–10",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Job details from employment agency",
          sections: [
            {
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "Role: ____",
                  answer: ["receptionist"],
                  why: 'Greg: "So this is a position for a receptionist — I believe you\'ve done that sort of work before?"',
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "Location: Fordham ____ Centre",
                  answer: ["Medical", "medical"],
                  why: "Greg: \"Well, this job's in Fordham, so not too far away for you, and it's at the medical centre there.\"",
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "____ Road, Fordham",
                  answer: ["Chastons", "chastons"],
                  why: "Greg: \"It's quite near the station, on Chastons Road... Chastons Road — that's C-H-A-S-T-O-N-S.\"",
                },
              ],
            },
            {
              heading: "Work involves",
              items: [
                {
                  kind: "text",
                  text: "dealing with enquiries",
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "making ____ and reorganising them",
                  answer: ["appointments"],
                  why: 'Greg: "Yes, and you\'d also be involved in making appointments, whether face to face or on the phone. And rescheduling them if necessary."',
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "maintaining the internal ____",
                  answer: ["database"],
                  why: 'Greg: "And another of your duties would be keeping the centre\'s database up-to-date."',
                },
                {
                  kind: "text",
                  text: "general administration",
                },
              ],
            },
            {
              heading: "Requirements",
              items: [
                {
                  kind: "gap",
                  n: 6,
                  text: "____ (essential)",
                  answer: ["experience"],
                  why: 'Greg: "...one thing they do require is someone with experience, and you did mention your work at the sports centre when you came in to see us."',
                },
                {
                  kind: "gap",
                  n: 7,
                  text: "a calm and ____ manner",
                  answer: ["confident"],
                  why: 'Greg: "...so they want someone who can cope with that and stay calm, and at the same time be confident when interacting with the public."',
                },
                {
                  kind: "text",
                  text: "good IT skills",
                },
              ],
            },
            {
              heading: "Other information",
              items: [
                {
                  kind: "gap",
                  n: 8,
                  text: "a ____ job – further opportunities may be available",
                  answer: ["temporary"],
                  why: "Greg: \"...I should tell you that this isn't a permanent job, it's temporary, so the contract would be just to the end of September.\"",
                },
                {
                  kind: "gap",
                  n: 9,
                  text: "hours: 7.45 a.m. to ____ p.m. Monday to Friday",
                  answer: ["1.15", "1:15"],
                  why: 'Julie: "What time would I finish?" — Greg: "One fifteen."',
                },
                {
                  kind: "gap",
                  n: 10,
                  text: "____ is available onsite",
                  answer: ["parking"],
                  why: 'Julie: "Oh, one thing ... is there parking available for staff at the centre?" — Greg: "Yes, there is, and it\'s also on a bus route."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Julie",
          text: "Hello?",
        },
        {
          speaker: "Greg",
          text: "Oh, hello. Is that Julie Davison?",
        },
        {
          speaker: "Julie",
          text: "Yes.",
        },
        {
          speaker: "Greg",
          text: "This is Greg Preston from the Employment Agency. We met last week when you came in to enquire about office work.",
        },
        {
          speaker: "Julie",
          text: "Oh, that's right.",
        },
        {
          speaker: "Greg",
          text: "Now we've just had some details come in of a job which might interest you.",
        },
        {
          speaker: "Julie",
          text: "OK.",
        },
        {
          speaker: "Greg",
          text: "So this is a position for a receptionist — I believe you've done that sort of work before?",
        },
        {
          speaker: "Julie",
          text: "Yes, I have, I worked in a sports centre for a couple of years before I got married and had the children.",
        },
        {
          speaker: "Greg",
          text: "Right. Well, this job's in Fordham, so not too far away for you, and it's at the medical centre there.",
        },
        {
          speaker: "Julie",
          text: "OK. So where exactly is that?",
        },
        {
          speaker: "Greg",
          text: "It's quite near the station, on Chastons Road.",
        },
        {
          speaker: "Julie",
          text: "Sorry?",
        },
        {
          speaker: "Greg",
          text: "Chastons Road — that's C-H-A-S-T-O-N-S.",
        },
        {
          speaker: "Julie",
          text: "OK, thanks. So what would the work involve? Dealing with enquiries from patients?",
        },
        {
          speaker: "Greg",
          text: "Yes, and you'd also be involved in making appointments, whether face to face or on the phone. And rescheduling them if necessary.",
        },
        {
          speaker: "Julie",
          text: "Fine, that shouldn't be a problem.",
        },
        {
          speaker: "Greg",
          text: "And another of your duties would be keeping the centre's database up-to-date. Then you might have other general administrative duties as well, but those would be the main ones.",
        },
        {
          speaker: "Julie",
          text: "OK.",
        },
        {
          speaker: "Greg",
          text: "Now when the details came in, I immediately thought of you because one thing they do require is someone with experience, and you did mention your work at the sports centre when you came in to see us.",
        },
        {
          speaker: "Julie",
          text: "Yes, in fact I enjoyed that job. Is there anything else they're looking for?",
        },
        {
          speaker: "Greg",
          text: "Well, they say it's quite a high-pressure environment, they're always very busy, and patients are often under stress, so they want someone who can cope with that and stay calm, and at the same time be confident when interacting with the public.",
        },
        {
          speaker: "Julie",
          text: "Well, after dealing with three children all under five, I reckon I can cope with that.",
        },
        {
          speaker: "Greg",
          text: "I'm sure you can. And then another thing they mention is that they're looking for someone with good IT skills ...",
        },
        {
          speaker: "Julie",
          text: "Not a problem.",
        },
        {
          speaker: "Greg",
          text: "So you'd be interested in following this up?",
        },
        {
          speaker: "Julie",
          text: "Sure. When would it start?",
        },
        {
          speaker: "Greg",
          text: "Well, they're looking for someone from the beginning of next month, but I should tell you that this isn't a permanent job, it's temporary, so the contract would be just to the end of September. But they do say that there could be further opportunities after that.",
        },
        {
          speaker: "Julie",
          text: "OK. And what would the hours be?",
        },
        {
          speaker: "Greg",
          text: "Well, they want someone who can start at a quarter to eight in the morning — could you manage that?",
        },
        {
          speaker: "Julie",
          text: "Yes, my husband would have to get the kids up and off to my mother's — she's going to be looking after them while I'm at work. What time would I finish?",
        },
        {
          speaker: "Greg",
          text: "One fifteen.",
        },
        {
          speaker: "Julie",
          text: "That should work out all right. I can pick the kids up on my way home, and then I'll have the afternoon with them. Oh, one thing ... is there parking available for staff at the centre?",
        },
        {
          speaker: "Greg",
          text: "Yes, there is, and it's also on a bus route.",
        },
        {
          speaker: "Julie",
          text: "Right. Well, I expect I'll have the car but it's good to know that. OK, so where do I go from here?",
        },
        {
          speaker: "Greg",
          text: "Well, if you're happy for me to do so, I'll forward your CV and references, and then the best thing would probably be for you to phone them so they can arrange for an interview.",
        },
        {
          speaker: "Julie",
          text: "Great. Well thank you very much.",
        },
        {
          speaker: "Greg",
          text: "You're welcome. Bye now.",
        },
        {
          speaker: "Julie",
          text: "Bye.",
        },
      ],
    },
    {
      part: 2,
      title: "Museum of Farming Life",
      audioStartSec: 443,
      groups: [
        {
          kind: "mcq",
          title: "Questions 11–14",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 11,
              text: "The museum building was originally",
              options: [
                { key: "A", label: "a factory." },
                { key: "B", label: "a private home." },
                { key: "C", label: "a hall of residence." },
              ],
              answer: "B",
              why: '"...a large building that was constructed in 1880 as the home of a local businessman, Alfred Palmer, of the Palmer biscuit factory. It was later sold and became a hall of residence for students in 1911..."',
            },
            {
              n: 12,
              text: "The university uses part of the museum building as",
              options: [
                { key: "A", label: "teaching rooms." },
                { key: "B", label: "a research library." },
                { key: "C", label: "administration offices." },
              ],
              answer: "A",
              why: '"...the university uses the main part of the building. You may see students going into the building for lessons..." (the two offices belong to the museum, and the library is only what a room used to be).',
            },
            {
              n: 13,
              text: "What does the guide say about the entrance fee?",
              options: [
                { key: "A", label: "Visitors decide whether or not they wish to pay." },
                { key: "B", label: "Only children and students receive a discount." },
                { key: "C", label: "The museum charges extra for special exhibitions." },
              ],
              answer: "A",
              why: '"Luckily, we\'ve managed to keep entry to the museum free... We do have a donation box just over there so feel free to give whatever amount you consider appropriate."',
            },
            {
              n: 14,
              text: "What are visitors advised to leave in the cloakroom?",
              options: [
                { key: "A", label: "cameras" },
                { key: "B", label: "coats" },
                { key: "C", label: "bags" },
              ],
              answer: "C",
              why: '"...you might like to keep your cameras with you. You might be more comfortable not carrying around heavy rucksacks, though keep your coats and jackets on as it\'s quite cold in the museum garden today."',
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 15–20",
          instructions:
            "What information does the speaker give about each of the following areas of the museum? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 15–20.",
          boxTitle: "Information",
          questionsHeading: "Areas of museum",
          choices: [
            { key: "A", label: "Parents must supervise their children." },
            { key: "B", label: "There are new things to see." },
            { key: "C", label: "It is closed today." },
            { key: "D", label: "This is only for school groups." },
            { key: "E", label: "There is a quiz for visitors." },
            { key: "F", label: "It features something created by students." },
            { key: "G", label: "An expert is here today." },
            { key: "H", label: "There is a one-way system." },
          ],
          questions: [
            {
              n: 15,
              text: "Four Seasons",
              answer: "F",
              why: '"Here you can watch a four-minute animation of a woodland scene. It was designed especially for the museum by a group of young people on a film studies course..."',
            },
            {
              n: 16,
              text: "Farmhouse Kitchen",
              answer: "G",
              why: '"And this morning, a specialist cheesemaker will be giving demonstrations of how it\'s produced."',
            },
            {
              n: 17,
              text: "A Year on the Farm",
              answer: "E",
              why: "\"If you're feeling competitive, you can take our memory test in which you answer questions about things you've seen in the museum.\"",
            },
            {
              n: 18,
              text: "Wagon Walk",
              answer: "A",
              why: '"The carts are old and fragile, so we ask you to keep your children close to you and ensure they don\'t climb on the carts."',
            },
            {
              n: 19,
              text: "Bees are Magic",
              answer: "C",
              why: "\"In the far corner of the garden is Bees are Magic, but we're redeveloping this area so you can't visit that at the moment.\"",
            },
            {
              n: 20,
              text: "The Pond",
              answer: "B",
              why: '"There are baby ducks that are only a few days old, as well as tiny frogs."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Guide",
          text: "Good morning everyone, and welcome to the Museum of Farming Life. I understand it's your first visit here, so I'd like to give you some background information about the museum and then explain a little about what you can see during your visit.",
        },
        {
          text: "So, where we're standing at the moment is the entrance to a large building that was constructed in 1880 as the home of a local businessman, Alfred Palmer, of the Palmer biscuit factory. It was later sold and became a hall of residence for students in 1911, and a museum in 1951. In 2005, a modern extension was built to accommodate the museum's collections.",
        },
        {
          text: "The museum's owned by the university, and apart from two rooms that are our offices, the university uses the main part of the building. You may see students going into the building for lessons, but it's not open to museum visitors, I'm afraid. It's a shame because the interior architectural features are outstanding, especially the room that used to be the library.",
        },
        {
          text: "Luckily, we've managed to keep entry to the museum free. This includes access to all the galleries, outdoor areas and the rooms for special exhibitions. We run activities for children and students, such as the museum club, for which there's no charge. We do have a donation box just over there so feel free to give whatever amount you consider appropriate.",
        },
        {
          text: "We do have a cloakroom, if you'd like to leave your coats and bags somewhere. Unlike other museums, photography is allowed here, so you might like to keep your cameras with you. You might be more comfortable not carrying around heavy rucksacks, though keep your coats and jackets on as it's quite cold in the museum garden today.",
        },
        {
          text: "I'd like to tell you about the different areas of the museum.",
        },
        {
          text: "Just inside, and outside the main gallery, we have an area called Four Seasons. Here you can watch a four-minute animation of a woodland scene. It was designed especially for the museum by a group of young people on a film studies course, and it's beautiful. Children absolutely love it, but then, so do adults.",
        },
        {
          text: "The main gallery's called Town and Country. It includes a photographic collection of prize-winning sheep and shepherds. Leaving Town and Country, you enter Farmhouse Kitchen, which is ... well, self-explanatory. Here we have the oldest collection of equipment for making butter and cheese in the country. And this morning, a specialist cheesemaker will be giving demonstrations of how it's produced. You may even get to try some.",
        },
        {
          text: "After that, you can go in two directions. To the right is a staircase that takes you up to a landing from where you can look down on the galleries. To the left is a room called A Year on the Farm. There's lots of seating here as sometimes we use the room for school visits, so it's a good place to stop for a rest. If you're feeling competitive, you can take our memory test in which you answer questions about things you've seen in the museum.",
        },
        {
          text: "The next area's called Wagon Walk. This contains farm carts from nearly every part of the country. It's surprising how much regional variation there was. Beside the carts are display boards with information about each one. The carts are old and fragile, so we ask you to keep your children close to you and ensure they don't climb on the carts.",
        },
        {
          text: "From Wagon Walk, you can either make your way back to reception or go out into the garden — or even go back to take another look in the galleries. In the far corner of the garden is Bees are Magic, but we're redeveloping this area so you can't visit that at the moment. You can still buy our honey in the shop, though.",
        },
        {
          text: "Finally, there's The Pond, which contains all kinds of interesting wildlife. There are baby ducks that are only a few days old, as well as tiny frogs. The Pond isn't deep and there's a fence around it, so it's perfectly safe for children.",
        },
      ],
    },
    {
      part: 3,
      title: "Origami as an Educational Tool",
      audioStartSec: 879,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 21 and 22",
          instructions: "Choose TWO letters, A–E.",
          numbers: [21, 22],
          prompt: "Which TWO educational skills were shown in the video of children doing origami?",
          options: [
            { key: "A", label: "solving problems" },
            { key: "B", label: "following instructions" },
            { key: "C", label: "working cooperatively" },
            { key: "D", label: "learning through play" },
            { key: "E", label: "developing hand-eye coordination" },
          ],
          answers: ["B", "D"],
          why: 'Lia: "On the video you could see them really listening hard to make sure they did all the steps in the right order to make the bird" (= B) and "One thing that really stood out for me was that the children were all having fun while being taught something new" (= D). They worked individually (not C).',
        },
        {
          kind: "match",
          title: "Questions 23–27",
          instructions:
            "Which comment do the students make about each of the following children in the video? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 23–27.",
          boxTitle: "Comments",
          questionsHeading: "Children",
          choices: [
            { key: "A", label: "demonstrated independence" },
            { key: "B", label: "asked for teacher support" },
            { key: "C", label: "developed a competitive attitude" },
            { key: "D", label: "seemed to find the activity calming" },
            { key: "E", label: "seemed pleased with the results" },
            { key: "F", label: "seemed confused" },
            { key: "G", label: "seemed to find the activity easy" },
          ],
          questions: [
            {
              n: 23,
              text: "Sid",
              answer: "D",
              why: 'Seb says Sid was disruptive beforehand, and Lia replies: "He really benefited from having to use his hands — it helped him to settle down and start concentrating."',
            },
            {
              n: 24,
              text: "Jack",
              answer: "A",
              why: 'Seb: "I noticed he seemed to want to work things out for himself." — Lia: "You could see him trying out different things rather than asking the teacher for help."',
            },
            {
              n: 25,
              text: "Naomi",
              answer: "C",
              why: 'Seb: "...she decided she wanted her mouse to be the best and that motivated her to try harder."',
            },
            {
              n: 26,
              text: "Anya",
              answer: "G",
              why: 'Lia: "She listened so carefully and then produced the perfect bird with very little effort."',
            },
            {
              n: 27,
              text: "Zara",
              answer: "F",
              why: 'Seb: "She looked as if she didn\'t really get what was going on." — Lia: "She seemed unsure about what she was supposed to do..."',
            },
          ],
        },
        {
          kind: "mcq",
          title: "Questions 28–30",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 28,
              text: "Before starting an origami activity in class, the students think it is important for the teacher to",
              options: [
                { key: "A", label: "make models that demonstrate the different stages." },
                { key: "B", label: "check children understand the terminology involved." },
                {
                  key: "C",
                  label: "tell children not to worry if they find the activity difficult.",
                },
              ],
              answer: "A",
              why: 'Seb: "I think it would have taken me ages to prepare examples, showing each of the steps involved in making the bird. But that was a really good idea." — Lia: "Mmm — those physical examples supported her verbal explanations really well."',
            },
            {
              n: 29,
              text: "The students agree that some teachers might be unwilling to use origami in class because",
              options: [
                { key: "A", label: "they may not think that crafts are important." },
                { key: "B", label: "they may not have the necessary skills." },
                { key: "C", label: "they may worry that it will take up too much time." },
              ],
              answer: "B",
              why: 'Seb: "I bet it\'s because so many teachers are clumsy like me." — Lia: "That\'s true — too much effort required if you\'re not good with your hands."',
            },
            {
              n: 30,
              text: "Why do the students decide to use origami in their maths teaching practice?",
              options: [
                { key: "A", label: "to correct a particular misunderstanding" },
                { key: "B", label: "to set a challenge" },
                { key: "C", label: "to introduce a new concept" },
              ],
              answer: "C",
              why: 'Seb: "...I think it would also work really well for presenting fractions, which is coming up soon." — Lia: "Good idea..."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Tutor",
          text: "So now I want you to discuss the lesson we've just been watching on the video and think about the ways in which origami can be a useful educational tool. Can you all work with the person sitting next to you ...",
        },
        {
          speaker: "Seb",
          text: "I had no idea that such a simple thing like folding squares of paper to make the shape of something like a bird could be such an amazing tool. It's made me see origami in a whole new light.",
        },
        {
          speaker: "Lia",
          text: "I know. It was interesting to see the educational skills the children were developing by doing origami. On the video you could see them really listening hard to make sure they did all the steps in the right order to make the bird.",
        },
        {
          speaker: "Seb",
          text: "That's right. In this lesson they were working individually but it would also be interesting to see if the children could work out how to make something simple without being given any direction. That would help with building teamwork as well.",
        },
        {
          speaker: "Lia",
          text: "Yes, but much more of a challenge. One thing that really stood out for me was that the children were all having fun while being taught something new.",
        },
        {
          speaker: "Seb",
          text: "Which is a key aim of any lesson with this age group. And although these kids had no problems with folding the paper, with younger children you could do origami to help practise fine motor skills.",
        },
        {
          speaker: "Lia",
          text: "Absolutely. Shall we talk about the individual children we saw on the video? I wrote all their names down and took some notes.",
        },
        {
          speaker: "Seb",
          text: "Yes, I did too.",
        },
        {
          speaker: "Lia",
          text: "OK, good. Let's start with Sid.",
        },
        {
          speaker: "Seb",
          text: "He was interesting because before they started doing the origami, he was being quite disruptive.",
        },
        {
          speaker: "Lia",
          text: "Yes. He really benefited from having to use his hands — it helped him to settle down and start concentrating.",
        },
        {
          speaker: "Seb",
          text: "Yes, I noticed that too. What about Jack? I noticed he seemed to want to work things out for himself.",
        },
        {
          speaker: "Lia",
          text: "Mmm. You could see him trying out different things rather than asking the teacher for help. What did you make of Naomi?",
        },
        {
          speaker: "Seb",
          text: "She seemed to be losing interest at one point but then she decided she wanted her mouse to be the best and that motivated her to try harder.",
        },
        {
          speaker: "Lia",
          text: "She didn't seem satisfied with hers in the end, though.",
        },
        {
          speaker: "Seb",
          text: "No.",
        },
        {
          speaker: "Lia",
          text: "Anya was such a star. She listened so carefully and then produced the perfect bird with very little effort.",
        },
        {
          speaker: "Seb",
          text: "Mmm — I think the teacher could have increased the level of difficulty for her.",
        },
        {
          speaker: "Lia",
          text: "Maybe. I think it was the first time Zara had come across origami.",
        },
        {
          speaker: "Seb",
          text: "She looked as if she didn't really get what was going on.",
        },
        {
          speaker: "Lia",
          text: "She seemed unsure about what she was supposed to do, but in the end hers didn't turn out too badly.",
        },
        {
          speaker: "Seb",
          text: "Yeah. I'm sure it was a positive learning experience for her.",
        },
        {
          speaker: "Lia",
          text: "Mmm. I think one reason why the origami activity worked so well in this class was that the teacher was well prepared.",
        },
        {
          speaker: "Seb",
          text: "Right. I think it would have taken me ages to prepare examples, showing each of the steps involved in making the bird. But that was a really good idea. The children could see what they were aiming for — and much better for them to be able to hold something, rather than just looking at pictures.",
        },
        {
          speaker: "Lia",
          text: "Mmm — those physical examples supported her verbal explanations really well.",
        },
        {
          speaker: "Seb",
          text: "It's strange that origami isn't used more widely. Why do you think that is?",
        },
        {
          speaker: "Lia",
          text: "Well, teachers may just feel it's not that appealing to children who are used to doing everything on computers, especially boys. Even if they're aware of the benefits.",
        },
        {
          speaker: "Seb",
          text: "Oh, I don't know. It's no different to any other craft activity. I bet it's because so many teachers are clumsy like me.",
        },
        {
          speaker: "Lia",
          text: "That's true — too much effort required if you're not good with your hands.",
        },
        {
          speaker: "Seb",
          text: "Well, anyway, I think we should try it out in our maths teaching practice with Year 3. I can see using origami is a really engaging way of reinforcing children's knowledge of geometric shapes, like they were doing in the video, but I think it would also work really well for presenting fractions, which is coming up soon.",
        },
        {
          speaker: "Lia",
          text: "Good idea — that's something most of the kids in that class might struggle with. Origami would also be good practice for using symmetry — but I think they did that last term.",
        },
        {
          speaker: "Seb",
          text: "OK — well let's try and get some ideas together and plan the lesson next week.",
        },
        {
          speaker: "Tutor",
          text: "OK, if you could all stop ...",
        },
      ],
    },
    {
      part: 4,
      title: "Victor Hugo",
      audioStartSec: 1297,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Victor Hugo",
          sections: [
            {
              heading: "His novel, Les Misérables",
              items: [
                {
                  kind: "text",
                  text: "It has been adapted for theatre and cinema.",
                },
                {
                  kind: "gap",
                  n: 31,
                  text: "We know more about its overall ____ than about its author.",
                  answer: ["plot"],
                  why: '"So, some of us, I\'m sure, have a pretty general idea of the plot, but we know much less about the author."',
                },
              ],
            },
            {
              heading: "His early career",
              items: [
                {
                  kind: "text",
                  text: "In Paris, his career was successful and he led the Romantic movement.",
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "He spoke publicly about social issues, such as ____ and education.",
                  answer: ["poverty"],
                  why: '"...he also gave many speeches about issues like the level of poverty in his society. He felt very strongly about this and about other areas where change was needed, like education."',
                },
                {
                  kind: "text",
                  text: "Napoleon III disliked his views and exiled him.",
                },
              ],
            },
            {
              heading: "His exile from France",
              items: [
                {
                  kind: "gap",
                  n: 33,
                  text: "Victor Hugo had to live elsewhere in ____.",
                  answer: ["Europe", "europe"],
                  why: '"So Victor Hugo was forced to reside in other parts of Europe."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "He used his income from the sale of some ____ he had written to buy a house on Guernsey.",
                  answer: ["poetry"],
                  why: '"This was a property that he bought using the money he\'d made in France from the publication of a collection of his poetry."',
                },
              ],
            },
            {
              heading: "His house on Guernsey",
              items: [
                {
                  kind: "text",
                  text: "Victor Hugo lived in this house until the end of the Empire in France.",
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "The ground floor contains portraits, ____ and tapestries that he valued.",
                  answer: ["drawings"],
                  why: '"...portraits of its members still hang in rooms on the ground floor, along with drawings that he did during his travels that he felt were important to him."',
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "He bought cheap ____ made of wood and turned this into beautiful wall carvings.",
                  answer: ["furniture"],
                  why: '"The walls are covered in dark wood panelling that Victor Hugo created himself using wooden furniture that he bought in the market. The items were relatively inexpensive, and he used them to create intricate carvings."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "The first floor consists of furnished areas with wallpaper and ____ that have a Chinese design.",
                  answer: ["lamps"],
                  why: '"There\'s a strong Chinese influence in these areas in things like the wallpaper pattern and the lamps..."',
                },
                {
                  kind: "text",
                  text: "The library still contains many of his favourite books.",
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "He wrote in a room at the top of the house that had a view of the ____.",
                  answer: ["harbour", "harbor"],
                  why: '"And then, at the very top of the house, there\'s a room called the Lookout — called that because it looks out over the harbour... where he would write until lunchtime..."',
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "He entertained other writers as well as poor ____ in his house.",
                  answer: ["children"],
                  why: '"...he entertained many other famous writers, but he also invited a large group of local children from the deprived areas of the island to dinner once a week."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "Victor Hugo's ____ gave ownership of the house to the city of Paris in 1927.",
                  answer: ["relatives"],
                  why: '"In 1927, the house was owned by his relatives, and they decided to donate it to the city of Paris."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Speaker",
          text: "The person I've chosen to talk about is the French writer Victor Hugo — many people have heard of him because his novel, Les Misérables, which he wrote in 1862, is famous around the world. It became a stage musical in the 1980s, and a film version was also released in 2012. So, some of us, I'm sure, have a pretty general idea of the plot, but we know much less about the author. Today, I'm going to provide a little more insight into this talented man and I'm going to talk particularly about the home he had on the island of Guernsey in the British Channel Islands.",
        },
        {
          text: "But first, his early career ... as I've said, he was a writer, he was at the height of his career in Paris and he was very highly regarded by his colleagues. As far as literature was concerned, he was the leading figure of the Romantic movement. However, as well as being a literary genius, he also gave many speeches about issues like the level of poverty in his society. He felt very strongly about this and about other areas where change was needed, like education. This kind of outspoken criticism was not well liked by the rulers of France and, eventually, the emperor — Napoleon III — told Victor Hugo to leave Paris and not return; in other words, he sent him into exile.",
        },
        {
          text: "So Victor Hugo was forced to reside in other parts of Europe. Guernsey was actually his third place of exile and he landed there in 1855. He produced a lot while on Guernsey — including Les Misérables — and to do this, he had to spend a great deal of time in the home that he had there. This was a property that he bought using the money he'd made in France from the publication of a collection of his poetry. It was the only property he ever owned, and he was very proud of it.",
        },
        {
          text: "The property Victor Hugo bought on Guernsey was a large, five-storey house in the capital town of St Peter Port and he lived there for 15 years, returning to France in 1870 when Napoleon's Empire collapsed. He decorated and furnished each level, or floor, of the house in unique and wonderful ways, and many people consider the inside of the house to be a 'work of art'. Today it's a museum that attracts 200,000 visitors a year.",
        },
        {
          text: "He lived in the house with his family ... and portraits of its members still hang in rooms on the ground floor, along with drawings that he did during his travels that he felt were important to him. In other ground-floor rooms, there are huge tapestries that he would have designed and loved. The walls are covered in dark wood panelling that Victor Hugo created himself using wooden furniture that he bought in the market. The items were relatively inexpensive, and he used them to create intricate carvings. They gave an atmosphere on the lower level that was shadowy and rather solemn.",
        },
        {
          text: "On the next level of the house there are two impressive lounges, where he entertained his guests. One lounge has entirely red furnishings, such as sofas and wall coverings, and the other blue. There's a strong Chinese influence in these areas in things like the wallpaper pattern and the lamps — which he would have made himself by copying original versions.",
        },
        {
          text: "His library, where he left many of his favourite books, forms the hallway to the third floor and was a comfortable area where he could relax and enjoy his afternoons. And then, at the very top of the house, there's a room called the Lookout — called that because it looks out over the harbour. In contrast to the rather dark lower levels, it's full of light and was like a glass office where he would write until lunchtime — often at his desk.",
        },
        {
          text: "So, Victor Hugo was a man of many talents, but he was also true to his values. While living in his house on Guernsey, he entertained many other famous writers, but he also invited a large group of local children from the deprived areas of the island to dinner once a week. What's more, he served them their food, which was an extraordinary gesture for the time period.",
        },
        {
          text: "In 1927, the house was owned by his relatives, and they decided to donate it to the city of Paris. It has since been restored using photographs from the period and, as I mentioned earlier, is now a museum that is open to the public.",
        },
      ],
    },
  ],
};
