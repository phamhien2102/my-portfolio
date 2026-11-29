import type { OfficialSpeaking, OfficialWriting } from "../types";

export const cam21Test1Writing: OfficialWriting = {
  task1: {
    prompt:
      "The graph below gives information about the number of jobs in four sectors of the economy in the US between 1960 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
    visual: {
      kind: "line",
      caption: "Number of jobs in four sectors of the economy in the US, 1960–2020",
      unit: "Jobs in millions",
      categories: ["1960", "1980", "2000", "2020"],
      series: [
        { name: "Manufacturing", values: [15, 20, 17, 13] },
        { name: "Retail", values: [6, 10, 15, 16] },
        { name: "Agriculture", values: [5, 3, 3, 2] },
        { name: "Healthcare", values: [2, 5, 11, 16] },
      ],
    },
    modelAnswer:
      "The line graph compares employment figures, measured in millions, across four sectors of the United States economy — manufacturing, retail, agriculture and healthcare — at twenty-year intervals from 1960 to 2020.\n\nOverall, the US labour market shifted markedly from goods-producing industries towards service sectors over the sixty-year period. While manufacturing initially accounted for by far the largest workforce, it fell substantially after 1980 and was eventually overtaken by both retail and healthcare, whereas agricultural employment declined to the lowest level throughout the later decades.\n\nIn 1960, manufacturing dominated with 15 million jobs, roughly triple the figures for retail (around 6 million) and agriculture (5 million), while healthcare employed just 2 million people. Manufacturing rose to a peak of 20 million in 1980, the highest figure recorded on the chart, before dropping steadily to 17 million in 2000 and 13 million by 2020.\n\nBy contrast, retail and healthcare expanded continuously. Retail employment climbed from 6 million in 1960 to 15 million in 2000, before levelling off slightly to reach 16 million in 2020. Healthcare experienced the steepest relative growth, rising modestly to 5 million in 1980 and then surging eightfold overall to match retail at 16 million in 2020. Meanwhile, agricultural jobs fell from 5 million in 1960 to 3 million in 1980, remained static until 2000, and edged down to 2 million at the end of the period.",
    candidateSample: {
      band: "5.5",
      essay:
        "The graph shows how changes are occupations in four different kind of jobs in the US from 1960 to 2020.\n\nIn 1960, the number of Manufacturing is the highest in these four sectors, 15 millions, and the second highest is Retail and Agriculture as a same number (5 million). I can see the hugh gap between highest number of occupations and second's in 1960. Moreover, Healthcare is lowest number at approximately 2.5 million.\n\nFirstly, the number of healthcare increace dramatically rather than the other three sectors. People who work as a healthcare had grown more than six times in 60 years, which is the highest number in 2020 with Retail sector. Furthermore, the number of Retail is also great rise.\n\nManufacturing was most common jobs in 1960, however these declined from 15 million to 13 million in 2020.\n\nIn addition, Agriculture was third highest in 1960 and had decreased 6 million to 2 million, which is the lowest in 2020.\n\nTo sum up, it can be seen that the economy in the US changed significantly in 60 years from 1960 to 2020, and at the same time occupations had been altered.",
      examinerComment:
        "This response is a good attempt at the task. It includes the main information in the line chart, though some key details are missing — notably manufacturing peaking in 1980 at 20 million. There is an attempt at an overview in the final paragraph, but it is too generic: an overview needs to summarise the main trends. Grammatical structures and word choice contain frequent errors in verb tenses, countable nouns and articles.",
      exampleOverview:
        "To sum up, it can be seen that the economy in the US changed significantly in 60 years, with jobs in manufacturing starting out as the highest, but being overtaken by the rising numbers in the retail and healthcare sectors by the end, and a downward trend in the numbers of jobs in the agricultural sector.",
    },
  },
  task2: {
    prompt:
      "The best way to provide enough homes in large cities is to build tall apartment blocks.\n\nTo what extent do you agree or disagree with this statement?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.",
    ideas: [
      "Vertical density multiplies housing capacity on scarce, expensive urban land.",
      "Living closer to city centres cuts commuting distances, emissions and infrastructure sprawl.",
      "High-rise living alone is not enough if units are luxury-priced or lack parks, schools and transit.",
      "Complementary policies — developing satellite towns, repurposing empty offices and promoting remote work — ease pressure on megacities.",
    ],
    modelAnswer:
      "Rapid urbanisation has left major cities worldwide struggling with acute housing shortages. While constructing high-rise apartment towers is undoubtedly an essential part of increasing urban housing supply, I only partly agree that it is the single best solution, because sustainable housing requires broader planning alongside vertical growth.\n\nThere is a compelling case for building upwards in densely populated metropolises. Land inside established cities such as Tokyo, Singapore or Ho Chi Minh City is strictly finite and prohibitively expensive. High-rise residential blocks multiply the number of households that can be accommodated on a single plot, lowering the land cost per unit and making homes more attainable for young professionals and working families. Furthermore, concentrating residents near employment hubs and public transport networks curbs urban sprawl, preserving surrounding farmland and reducing car dependence.\n\nNevertheless, relying solely on tall apartment blocks carries clear limitations. Firstly, without government regulation, developers often favour luxury condominiums for investors rather than affordable flats for ordinary citizens, leaving the underlying shortage unresolved. Secondly, rows of poorly planned towers can strain local roads, schools and drainage systems while creating cramped, impersonal neighbourhoods that harm families' wellbeing. Equally viable alternatives exist: governments can convert vacant commercial buildings into flats, upgrade rail links to medium-density commuter towns, and incentivise businesses to locate jobs in regional cities so fewer people feel forced into overcrowded capitals.\n\nIn conclusion, tall apartment buildings are a vital tool for maximising scarce city land, yet they work best not in isolation, but as part of an integrated strategy that combines affordable housing rules, green public spaces and regional development.",
    candidateSample: {
      band: "7.0",
      essay:
        "Firstly, tall apartment blocks economize land area since it makes use of its vertical space compared to multiple residential areas which waste a major portion of area, multiple apartments can squeeze in more homes at each floor. Besides, heavily populated cities are rife with locals and expatriates seeking a place to live in a while they go about their business there. By utilising the apartment's geometrical structure, more homes can be provided for them at a cheaper cost.\n\nMoreover, apartment blocks usually offer homes at a price lower than the ones set for onland homes. Bungalows, semi-detached, double story houses and others would usually be a pain in the wallet for someone without a stable or sufficient income, much like those who are new to the city. By building more apartments, more affordable housing can be accessed by many layers of the society. To paint a picture, we can visualize an example of a rookie worker at a major firm in a big city like Kuala Lumpur. He or she might not be planning to permanently reside there and raise a family but they definitely have the option of a stable house to return to at the end of a day's work. For families, they definitely can benefit the most as they do not have to pay a throat-choking price while still juggling the cost of raising children and dealing with bills and taxes.\n\nIn conclusion, governments should implement an urban-planning scheme which involve building more tall apartment blocks in large cities. In doing so, the percentage of homelessness may decrease largely. Not only that, the productivity of the city will improve and boost the country's overall economy. Homes are crucial for a harmonious and safe community as well as healing one's mental health. Although there may be other mechanisms in place to achieve this common goal, I still stand firm with my reasons.",
      examinerComment:
        "This is a strong response overall. It addresses the efficient use of vertical space and affordability, supported by concrete examples (rookie workers and families in Kuala Lumpur). Logical progression, varied linking devices and strong collocations earn Band 7, though comparing tall apartment blocks against alternative housing solutions would be needed to address 'the best way' more fully for a higher band.",
    },
  },
};

export const cam21Test1Speaking: OfficialSpeaking = {
  part1: [
    {
      topic: "Hairstyles",
      questions: [
        "Where do you go to get a haircut?",
        "Have you changed your hairstyle recently?",
        "Would you ever change the colour of your hair?",
        "Do you enjoy going to the hairdresser/barber?",
      ],
    },
  ],
  part2: {
    cue: "Describe a time when you used information for tourists, for example from a guidebook or online.",
    bullets: [
      "where you got this information",
      "what place this information was about",
      "what information you got",
      "and explain whether this information was very helpful for you.",
    ],
  },
  part3: [
    {
      topic: "Different types of holidays",
      questions: [
        "What are the most popular kinds of holidays for people from your country to go on?",
        "Do you think most people prefer to have a holiday abroad rather than in their own country?",
        "Why do some people want to do absolutely nothing when they go away on holiday?",
      ],
    },
    {
      topic: "Tourist attractions",
      questions: [
        "What are the kinds of tourist attraction that visitors to your country like to see?",
        "Do you think tourist attractions such as museums should be free for local people to visit?",
        "What can make a tourist attraction disappointing for visitors?",
      ],
    },
  ],
};
