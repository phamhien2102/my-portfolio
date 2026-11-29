import type { OfficialReading } from "../types";

export const cam21Test2Reading: OfficialReading = {
  passages: [
    {
      title: "Do animals dream?",
      paragraphs: [
        {
          text: "Studies using electrodes attached to the heads of sleepers have shown that when we sleep, we do so in two ways that alternate throughout the night. The first is rapid eye movement (REM) or active sleep. During this stage our eyes move, even though our eyelids are closed. Our muscles also twitch slightly, though they are largely paralysed so we don't hurt ourselves. In contrast, we also engage in non-REM sleep, during which we barely move at all. Most dream states, and certainly those with the most vivid dreams, happen during REM sleep.",
        },
        {
          text: "There's some evidence that other mammals may also dream. For example, researchers compared the brain patterns of rats running through a maze when awake with their brain patterns during REM sleep. They found the patterns were very similar and concluded that the sleeping rats were dreaming about going through the maze.",
        },
        {
          text: "But finding evidence of dreaming in non-mammals has proved more difficult. Their brains are very different from those of humans, and it can often be difficult to record their activity while they are sleeping. Recently, however, researchers succeeded in recording brain activity in sleeping pigeons. As in mammals, the recordings revealed both REM and non-REM sleep. Intriguingly, REM sleep activity was high in brain regions involved in processing visual information, especially images related to physical activities such as flying, which suggests that this may possibly be what the pigeons were dreaming about.",
        },
        {
          text: "That said, dreaming and REM sleep are unlikely to be universal in the animal kingdom. For example, sponges don't have brains, so they lack the machinery for dreaming. There are also some animals with unusual sleep patterns. These include whales and dolphins, which do not shut down their entire brain when they sleep, but only half of it, keeping the rest awake. They also show no sign of REM sleep, suggesting that they may only experience non-REM dreams, which are less vivid. This is surprising because we tend to think of whales and dolphins as having complex inner lives. It's thought that they don't experience REM sleep because during REM sleep animals are more vulnerable to extremes of temperature.",
        },
        {
          text: "Nevertheless, in many cases REM sleep does seem to have benefits. Growing evidence from birds and mammals suggests that REM sleep and dreaming are important for forming memories and learning. It is believed that when events are replayed in dreams, this helps to integrate memories into longer-term storage. As soon as animals evolved moderately complex lifestyles, they would have needed to dream in order to manage these lifestyles.",
        },
        {
          text: "However, we still don't understand how this outward behaviour relates to internal experience. It seems impossible to know what it is like to be a rat or a pigeon, let alone imagine their dreamscapes. We are quick to interpret the twitching limbs and quiet barks of sleeping dogs, but the truth is that we don't know if there is an internal experience of chasing rabbits that comes along with that.",
        },
        {
          text: "Another non-human dreamer offers insight here. In 2019, while making a documentary, David Scheel of Alaska Pacific University in the USA housed an octopus named Heidi in a tank in his living room. At one point, in the middle of the night, Heidi seemed to dream: her limbs and head moved, and her skin rapidly changed colour, as though she was pursuing a crab.",
        },
        {
          text: "Similarly, a report recently emerged of a sleeping octopus apparently having a nightmare. Costello, as the octopus was called, thrashed around, extended his mantle as if trying to make himself look bigger, and squirted ink as though he were being attacked by a predator. The nightmare study is intriguing, says Scheel, but is only based on one animal. He argues that as well as outward behaviour, brain imaging is needed to show that the octopuses are replaying sequences of activities from their waking lives in dreams.",
        },
        {
          text: "The trouble is that we will never be able to experience any animal's dreams. That goes for other humans' dreams too. But we can try to imagine what these dreamscapes are like by meeting animals on their own terms. For example, vision is the dominant sense for many humans, and so our dreams are heavily visual too. Dogs primarily navigate the world using smell while spiders rely much more on vibrations.",
        },
        {
          text: "It is likely that dreaming has served multiple purposes since the first complex animals evolved. And if this is the case, it is possible that better understanding of these purposes might shed light on the true purpose of our own dreams.",
        },
      ],
      groups: [
        {
          kind: "table",
          title: "Questions 1–5",
          instructions:
            "Complete the table below. Choose ONE WORD ONLY from the passage for each answer.",
          limit: "ONE WORD ONLY",
          caption: "Research into sleep and dreaming",
          columns: ["Animal / Group", "Research findings", "Comment"],
          rows: [
            [
              "Humans",
              "• humans experience REM sleep and non-REM sleep\n• in REM sleep, the eyes and muscles move",
              "",
            ],
            [
              "{{1}}",
              "• similar brain patterns were observed when active and sleeping",
              "indicative of dreaming",
            ],
            [
              "Pigeons",
              "• when sleeping, pigeons displayed activity in parts of the brain that deal with {{2}} input",
              "may have been dreaming of flying",
            ],
            [
              "Whales and dolphins",
              "• still have {{3}} their brain awake when they sleep\n• don't experience REM sleep, as this could affect their sensitivity to {{4}}",
              "their dreams are probably not very {{5}}",
            ],
          ],
          gaps: [
            {
              n: 1,
              answer: ["rats"],
              why: 'Paragraph 2: "...researchers compared the brain patterns of rats running through a maze when awake with their brain patterns during REM sleep."',
            },
            {
              n: 2,
              answer: ["visual"],
              why: 'Paragraph 3: "Intriguingly, REM sleep activity was high in brain regions involved in processing visual information..."',
            },
            {
              n: 3,
              answer: ["half"],
              why: 'Paragraph 4: "These include whales and dolphins, which do not shut down their entire brain when they sleep, but only half of it, keeping the rest awake."',
            },
            {
              n: 4,
              answer: ["temperature"],
              why: 'Paragraph 4: "...during REM sleep animals are more vulnerable to extremes of temperature."',
            },
            {
              n: 5,
              answer: ["vivid"],
              why: 'Paragraph 4: "...suggesting that they may only experience non-REM dreams, which are less vivid."',
            },
          ],
        },
        {
          kind: "tf",
          mode: "TFNG",
          title: "Questions 6–13",
          instructions:
            "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
          questions: [
            {
              n: 6,
              text: "Dreaming about past experiences helps us to create lasting memories of them.",
              answer: "TRUE",
              why: 'Paragraph 5: "It is believed that when events are replayed in dreams, this helps to integrate memories into longer-term storage."',
            },
            {
              n: 7,
              text: "It is now possible to tell what type of dream a dog is having.",
              answer: "FALSE",
              why: 'Paragraph 6: "...the truth is that we don\'t know if there is an internal experience of chasing rabbits that comes along with that."',
            },
            {
              n: 8,
              text: "David Scheel's documentary was influential on other research into the sleeping patterns of octopuses.",
              answer: "NOT GIVEN",
              why: "Paragraphs 7–8 describe Scheel's documentary and the Costello nightmare report, without stating whether Scheel's documentary influenced that research.",
            },
            {
              n: 9,
              text: "While it was asleep, the octopus called Costello reacted as if it was hunting.",
              answer: "FALSE",
              why: "Paragraph 8 says Costello acted as though he were being attacked by a predator (defending himself), whereas Heidi was the octopus acting as if hunting a crab.",
            },
            {
              n: 10,
              text: "Scheel believes more research into octopuses' dreams should be carried out.",
              answer: "TRUE",
              why: 'Paragraph 8: "He argues that as well as outward behaviour, brain imaging is needed to show that the octopuses are replaying sequences of activities..."',
            },
            {
              n: 11,
              text: "We may soon be able to share the dreams of other human beings.",
              answer: "FALSE",
              why: "Paragraph 9: \"The trouble is that we will never be able to experience any animal's dreams. That goes for other humans' dreams too.\"",
            },
            {
              n: 12,
              text: "Hearing may be an important part of the dreams of some animals.",
              answer: "NOT GIVEN",
              why: "Paragraph 9 mentions vision (humans), smell (dogs) and vibrations (spiders), but never mentions hearing.",
            },
            {
              n: 13,
              text: "Interest in the reasons why humans dream has increased greatly in recent times.",
              answer: "NOT GIVEN",
              why: "Paragraph 10 notes animal dream studies may shed light on our own dreams, without commenting on whether interest has risen recently.",
            },
          ],
        },
      ],
    },
    {
      title: "Mapungubwe",
      subtitle:
        "Located in southern Africa just below the Limpopo River, the kingdom of Mapungubwe flourished between the 11th and 13th century CE",
      paragraphs: [
        {
          label: "A",
          text: "Mapungubwe, which was one of the first states in southern Africa, was formed by Bantu-speaking peoples who were farmers. The area controlled by the rulers of Mapungubwe had at its heart a large sandstone plateau, which was easily defended due to its inaccessibility. As with other kingdoms in the region of southern Africa, cattle herding and other types of farming brought plenty of food and a surplus that could be traded for needed goods. Archaeology has revealed extensive layers of bones and manure, which indicate that from the 9th century CE there were large cattle herds, the traditional source of political power in southern African communities. The archaeological record for the 10th century shows a marked increase in the number of domesticated cattle in the area as well as cotton cultivation and weaving, as indicated by abundant finds of spindle whorls.",
        },
        {
          label: "B",
          text: "The total population of Mapungubwe at its peak in the mid-13th century was around 5,000 people. The chief or king of Mapungubwe was likely the wealthiest individual in the society, and would have owned more cattle and precious materials than anyone else. The king and his advisers dwelt in a stone enclosure composed of stone walls and housing built on the highest level of the community's territory, a natural sandstone hill which is some 30 metres high and 100 metres in length. Occupation on the hill dates from the 11th century and the entire complex was surrounded by a wooden palisade*, as indicated by postholes made in the rock. The rest of the community lived in mud and thatch housing spread out below the hill, although there is one stone structure here. This settlement, known as Babandyanalo, covers around 5 hectares (12.3 acres) and predates the hilltop structures.",
        },
        {
          label: "C",
          text: "The kings of Mapungubwe were buried at the top of the hill site in a demarcated area away from the dwellings, while other members of the community were buried at the surrounding valley level. A wooden staircase connected the two levels, the sockets for the steps being clearly visible in the sandstone cliff face. There were some grander residences dotted around the outskirts of Babandyanalo, and these probably belonged to male relatives of the king. There are many other smaller but still impressive sites across the Mapungubwe plateau, which are located anywhere from 15 to 100 kilometres from the major hill site. Containing stone residences and walls, they likely belonged to local chiefs who acted as servants to the king.",
        },
        {
          label: "D",
          text: "The Mapungubwe plateau has a very high number of carnivore animal remains and ivory splinters, suggesting that the skins of these large animals and ivory elephant tusks were accumulated, probably for trade with coastal areas reached by the Limpopo River. The presence of glass beads, almost certainly from India, indicate there was trade of some sort with other states on the coast who, in turn, traded with merchants travelling from India by sea. Mapungubwe also benefitted from locally-sourced copper and the gold trade as it passed from the kingdom of Great Zimbabwe (12–15th century), situated to the north of Mapungubwe, to the coastal city of Kosala. It is likely that trade links led to a strengthening of political authority in order to control and even monopolise these lucrative interregional connections.",
        },
        {
          label: "E",
          text: "Archaeological discoveries reveal that pottery was produced on a scale large enough to suggest the presence of professional potters, and is another indicator of the prosperity of Mapungubwe society. Archaeological finds include spherical vessels with short necks, beakers, and bowls, many of which have decorative stamps. There are also ceramic discs, and whistles. In addition, cattle, sheep, and goat figurines, and small figures of highly stylised humans with elongated bodies and short limbs have been found. The figures may have been used in ceremonies as offerings to ancestors, but their precise function is not known. Other discoveries include small jewellery items made from locally sourced copper.",
        },
        {
          label: "F",
          text: "Beautifully decorated artefacts made of gold have also been found at Mapungubwe. A type of decoration, found nowhere else except Great Zimbabwe, involved the crafting of gold into small rectangular sheets and carving geometrical patterns into it. These sheets were then used to cover wooden objects (which have not survived) using small tacks, also made of gold. One such object that has been discovered may have been a sceptre, while additional evidence of local gold-working is a rhinoceros figurine made from small hammered sheets, and thousands of small gold beads. These objects were all found at the royal burial site and date to c. 1150. They are the first known indicators that gold had an intrinsic value of its own (as opposed to that of a currency) in southern Africa.",
        },
        {
          label: "G",
          text: "The kingdom of Mapungubwe was already in decline by the late 13th century, probably because overpopulation placed too much stress on local resources, a situation that may have been brought to a crisis point by a series of droughts. Trade routes may also have shifted northwards. Certainly, the areas that now prospered were to the north, such as Great Zimbabwe.",
        },
      ],
      footnotes: [
        "* palisade: typically a row of closely placed, high vertical wooden or iron posts used as a means of defence",
      ],
      groups: [
        {
          kind: "match",
          title: "Questions 14–19",
          instructions:
            "Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G.",
          choices: [
            { key: "A", label: "Paragraph A" },
            { key: "B", label: "Paragraph B" },
            { key: "C", label: "Paragraph C" },
            { key: "D", label: "Paragraph D" },
            { key: "E", label: "Paragraph E" },
            { key: "F", label: "Paragraph F" },
            { key: "G", label: "Paragraph G" },
          ],
          questions: [
            {
              n: 14,
              text: "a mention of the uncertainty regarding the purpose of certain objects",
              answer: "E",
              why: 'Paragraph E: "The figures may have been used in ceremonies as offerings to ancestors, but their precise function is not known."',
            },
            {
              n: 15,
              text: "the likelihood that a climatic factor increased the problems Mapungubwe faced",
              answer: "G",
              why: 'Paragraph G: "...a situation that may have been brought to a crisis point by a series of droughts."',
            },
            {
              n: 16,
              text: "a mention of the location where members of the king's family are thought to have lived",
              answer: "C",
              why: 'Paragraph C: "There were some grander residences dotted around the outskirts of Babandyanalo, and these probably belonged to male relatives of the king."',
            },
            {
              n: 17,
              text: "a reference to people who brought goods by ship",
              answer: "D",
              why: 'Paragraph D: "...traded with merchants travelling from India by sea."',
            },
            {
              n: 18,
              text: "an estimate of the size to which the Mapungubwe community grew",
              answer: "B",
              why: 'Paragraph B: "The total population of Mapungubwe at its peak in the mid-13th century was around 5,000 people."',
            },
            {
              n: 19,
              text: "a mention of agricultural produce being exchanged for other items",
              answer: "A",
              why: 'Paragraph A: "...cattle herding and other types of farming brought plenty of food and a surplus that could be traded for needed goods."',
            },
          ],
        },
        {
          kind: "mcq2",
          title: "Questions 20 and 21",
          instructions: "Choose TWO letters, A–E.",
          numbers: [20, 21],
          prompt:
            "The archaeological record reveals information about gold and the kingdom of Mapungubwe. Which TWO pieces of information are mentioned by the writer?",
          options: [
            { key: "A", label: "Not everyone in Mapungubwe used gold as a form of payment." },
            {
              key: "B",
              label: "Items of gold were placed close to where Mapungubwe kings were buried.",
            },
            {
              key: "C",
              label: "The most valuable item discovered in Mapungubwe was a sceptre made of gold.",
            },
            {
              key: "D",
              label:
                "The way gold was decorated in Mapungubwe was also practised in another kingdom.",
            },
            {
              key: "E",
              label: "Working with gold was a respected occupation in the Mapungubwe community.",
            },
          ],
          answers: ["B", "D"],
          why: 'Paragraph F notes the gold decoration technique was "found nowhere else except Great Zimbabwe" (D) and "These objects were all found at the royal burial site" (B).',
        },
        {
          kind: "summary",
          title: "Questions 22–26",
          instructions:
            "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          limit: "ONE WORD ONLY",
          heading: "Archaeological discoveries",
          paragraphs: [
            "The Mapungubwe community's {{22}} is indicated by the amount of professionally made pottery discovered at the site. Many of these objects, such as beakers and bowls, are highly decorated and have been marked with stamps. Other finds include round ceramic objects, {{23}} and figures of various animals, as well as models of people with stretched {{24}}. It is possible that these had a role in ceremonies to honour {{25}}. In addition, pieces of {{26}} made from a local metal have been found at the site.",
          ],
          gaps: [
            {
              n: 22,
              answer: ["prosperity"],
              why: 'Paragraph E: "...is another indicator of the prosperity of Mapungubwe society."',
            },
            {
              n: 23,
              answer: ["whistles"],
              why: 'Paragraph E: "There are also ceramic discs, and whistles."',
            },
            {
              n: 24,
              answer: ["bodies"],
              why: 'Paragraph E: "...small figures of highly stylised humans with elongated bodies and short limbs..."',
            },
            {
              n: 25,
              answer: ["ancestors"],
              why: 'Paragraph E: "The figures may have been used in ceremonies as offerings to ancestors..."',
            },
            {
              n: 26,
              answer: ["jewellery", "jewelry"],
              why: 'Paragraph E: "Other discoveries include small jewellery items made from locally sourced copper."',
            },
          ],
        },
      ],
    },
    {
      title: "Artificial Intelligence",
      paragraphs: [
        {
          text: "In many countries in the West, hysteria about the future of artificial intelligence (AI) is everywhere. There seems to be no shortage of sensationalist news about how AI could cure diseases, accelerate human innovation and improve human creativity. Just looking at the media headlines, you might think that we are already living in a future where AI has infiltrated every aspect of society.",
        },
        {
          text: "While it is undeniable that AI has opened up a wealth of promising opportunities, it has also led to the emergence of a mindset that can be best described as 'AI solutionism'. This is the philosophy that, given enough data, machine learning algorithms can solve all of humanity's problems. But, in fact, instead of supporting AI progress, this mindset actually jeopardises the value of machine intelligence by disregarding important AI safety principles and setting unrealistic expectations about what AI can really do for humanity.",
        },
        {
          text: "In only a few years, AI solutionism has made its way from the technology evangelists' mouths in Silicon Valley in California to the minds of government officials and policymakers around the world. The pendulum has swung from the dystopian notion that AI will destroy humanity to the utopian belief that our algorithmic saviour is here.",
        },
        {
          text: "We are now seeing governments pledge support to national AI initiatives and compete in a technological race to dominate the burgeoning machine-learning sector. While many politicians proclaim the transformative effects of the coming 'AI revolution', they fail to realise the complexity around deploying advanced machine learning systems in the real world.",
        },
        {
          text: "One of the most promising varieties of AI technologies are neural networks. This form of machine learning is loosely modelled on the neuronal structure of the human brain, but on a much smaller scale. But what many politicians do not understand is that simply adding a neural network to a problem will not automatically mean that you'll find a solution. Similarly, adding a neural network to a system of government does not mean it will be instantaneously more inclusive or fair.",
        },
        {
          text: "AI systems need a lot of data to function, but the public sector typically does not have the appropriate data infrastructure to support advanced machine learning. Most of the data remains stored in offline archives. The few digitised sources of data that exist tend to be buried in bureaucracy. More often than not, data is spread across different government departments that each require special permissions to be accessed. Above all, the public sector typically lacks the human talent with the right technological capabilities to fully reap the benefits of machine intelligence.",
        },
        {
          text: "For these reasons, the sensationalism over AI has attracted many critics. Stuart Russell, a professor of computer science at the University of California, Berkeley, has long advocated a more sensible and realistic approach that focuses on simple everyday applications of AI instead of the hypothetical takeover by super-intelligent robots. Similarly, Rodney Brooks, professor of robotics at Massachusetts Institute of Technology, writes that 'almost all innovations in robotics and AI take far, far, longer to be really widely deployed than people in the field and outside the field imagine'.",
        },
        {
          text: "One of the many difficulties in deploying machine learning systems is that AI is extremely susceptible to adversarial attacks. This means that a malicious AI can target another AI to make it behave in a certain way, such as forcing it to make wrong predictions. Many researchers have warned against the rolling out of AI without appropriate security standards and defence mechanisms. Still, AI security remains an often overlooked topic when machine learning systems are installed.",
        },
        {
          text: "If we are to reap the benefits and minimise the potential harms of AI, we must start thinking about how machine learning can be meaningfully applied to specific areas of government, business and society. This means we need to have a discussion about AI ethics and the distrust that many people have towards machine learning.",
        },
        {
          text: "Most importantly, we need to be aware of the limitations of AI and where people still need to take the lead. Instead of painting an unrealistic picture of the power of AI, it is important to take a step back and separate the actual technological capabilities of AI from fantasy.",
        },
        {
          text: "The medical profession has also recognised the drawbacks to AI. The IBM Watson for Oncology programme was a piece of AI that was meant to help doctors treat cancer. Even though it was developed to deliver the best recommendations, human experts found it hard to trust the machine. As a result, the AI programme was abandoned in most hospitals where it was trialled.",
        },
        {
          text: "Similar difficulties arose in the legal domain when algorithms were used in courts in the US to sentence criminals. An algorithm calculated risk assessment scores and advised judges on the sentencing. The system was found to amplify structural racial discrimination and was later abandoned.",
        },
        {
          text: "There are some crucial lessons here for everyone aiming to boost investments in national AI programmes. These examples demonstrate that there is no AI solution for everything. Using AI simply for the sake of AI may not always be productive or useful, and not every issue is best addressed by applying machine intelligence to it. All solutions come with a cost and not everything that can be automated should be.",
        },
      ],
      groups: [
        {
          kind: "mcq",
          title: "Questions 27–29",
          instructions: "Choose the correct letter, A, B, C or D.",
          questions: [
            {
              n: 27,
              text: "What is the writer doing in the first paragraph?",
              options: [
                { key: "A", label: "predicting the future impact of AI" },
                { key: "B", label: "describing a public perception of AI" },
                { key: "C", label: "outlining some possible benefits of AI" },
                { key: "D", label: "highlighting the breadth of the influence of AI" },
              ],
              answer: "B",
              why: 'Paragraph 1 describes Western media hysteria and sensationalist headlines making people "think that we are already living in a future where AI has infiltrated every aspect of society."',
            },
            {
              n: 28,
              text: "When discussing AI solutionism in the second paragraph, the writer",
              options: [
                { key: "A", label: "points out a risk involved." },
                { key: "B", label: "specifies its probable origins." },
                { key: "C", label: "mentions its chief supporters." },
                { key: "D", label: "weighs up some pros and cons." },
              ],
              answer: "A",
              why: "Paragraph 2 warns that AI solutionism jeopardises machine intelligence by disregarding AI safety principles and setting unrealistic expectations.",
            },
            {
              n: 29,
              text: "In the fourth paragraph, the writer suggests that many politicians may",
              options: [
                {
                  key: "A",
                  label: "have failed to appreciate the true potential of AI initiatives.",
                },
                {
                  key: "B",
                  label: "have misunderstood the function of the machine-learning sector.",
                },
                {
                  key: "C",
                  label: "be unaware of the challenges of implementing national AI initiatives.",
                },
                {
                  key: "D",
                  label: "be too keen to enter the race to dominate the machine-learning sector.",
                },
              ],
              answer: "C",
              why: "Paragraph 4: \"While many politicians proclaim the transformative effects of the coming 'AI revolution', they fail to realise the complexity around deploying advanced machine learning systems in the real world.\"",
            },
          ],
        },
        {
          kind: "summary",
          title: "Questions 30–35",
          instructions:
            "Complete the summary using the list of words, A–I, below. Choose the correct letter, A–I, for each answer.",
          heading: "AI in government, medicine and the law",
          paragraphs: [
            "Neural networks are a promising area of AI technology for governments. However, many politicians overestimate their capabilities, believing that the mere addition of a neural network will produce solutions and promote {{30}}.",
            "Most public sector organisations have not set up the necessary {{31}} to manage the huge amount of data required to enable AI to function. Complex bureaucracy is another issue, as each person involved needs {{32}} to access the relevant data, which is often spread across different departments. But the main problem is that few public sector employees have the {{33}} to take full advantage of machine intelligence.",
            "The medical profession experimented with an AI programme, but their experts had little faith in its {{34}}, and the programme was abandoned. US courts also abandoned the use of algorithms when it was found that these reflected and magnified the existing {{35}} within the legal profession.",
          ],
          choices: [
            { key: "A", label: "reliability" },
            { key: "B", label: "funding" },
            { key: "C", label: "skills" },
            { key: "D", label: "prejudices" },
            { key: "E", label: "computers" },
            { key: "F", label: "equality" },
            { key: "G", label: "framework" },
            { key: "H", label: "confidentiality" },
            { key: "I", label: "approval" },
          ],
          gaps: [
            {
              n: 30,
              answer: ["F"],
              why: 'Paragraph 5: "...adding a neural network to a system of government does not mean it will be instantaneously more inclusive or fair" (= equality).',
            },
            {
              n: 31,
              answer: ["G"],
              why: 'Paragraph 6: "...the public sector typically does not have the appropriate data infrastructure to support advanced machine learning" (= framework).',
            },
            {
              n: 32,
              answer: ["I"],
              why: 'Paragraph 6: "...different government departments that each require special permissions to be accessed" (= approval).',
            },
            {
              n: 33,
              answer: ["C"],
              why: 'Paragraph 6: "Above all, the public sector typically lacks the human talent with the right technological capabilities..." (= skills).',
            },
            {
              n: 34,
              answer: ["A"],
              why: 'Paragraph 11: "Even though it was developed to deliver the best recommendations, human experts found it hard to trust the machine" (= reliability).',
            },
            {
              n: 35,
              answer: ["D"],
              why: 'Paragraph 12: "The system was found to amplify structural racial discrimination and was later abandoned" (= prejudices).',
            },
          ],
        },
        {
          kind: "tf",
          mode: "YNNG",
          title: "Questions 36–39",
          instructions:
            "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
          questions: [
            {
              n: 36,
              text: "Stuart Russell's proposals regarding the use of AI are impractical.",
              answer: "NO",
              why: 'Paragraph 7 calls Stuart Russell\'s approach "a more sensible and realistic approach that focuses on simple everyday applications of AI..."',
            },
            {
              n: 37,
              text: "Rodney Brooks' view has attracted unfair criticism from supporters of AI.",
              answer: "NOT GIVEN",
              why: "Paragraph 7 quotes Rodney Brooks on deployment taking far longer than imagined, without mentioning any criticism of his view.",
            },
            {
              n: 38,
              text: "Nowadays, the need to protect AI systems is always taken into account when they are set up.",
              answer: "NO",
              why: 'Paragraph 8: "Still, AI security remains an often overlooked topic when machine learning systems are installed."',
            },
            {
              n: 39,
              text: "In order to benefit from AI and minimise the harms, we have to explore people's concerns about its use.",
              answer: "YES",
              why: 'Paragraph 9: "If we are to reap the benefits and minimise the potential harms of AI... we need to have a discussion about AI ethics and the distrust that many people have towards machine learning."',
            },
          ],
        },
        {
          kind: "mcq",
          title: "Question 40",
          instructions: "Choose the correct letter, A, B, C or D.",
          questions: [
            {
              n: 40,
              text: "What would be a suitable subtitle for Reading Passage 3?",
              options: [
                { key: "A", label: "How to make the most of what AI has to offer" },
                { key: "B", label: "Why AI may not be the answer to our problems" },
                { key: "C", label: "Why governments should not invest in AI systems" },
                { key: "D", label: "How AI could improve the efficiency of the public sector" },
              ],
              answer: "B",
              why: 'The whole passage critiques "AI solutionism" and concludes in Paragraph 13: "These examples demonstrate that there is no AI solution for everything."',
            },
          ],
        },
      ],
    },
  ],
};
