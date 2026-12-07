/** Unit 16 · The energy crisis — Natural resources, Alternative fuels, Academic Reading. */

/** Book §1.1 quiz (p. 84). */
export const UNIT_16_EX_1_1 = [
  {
    id: "u16-11-1",
    prompt:
      "You decide to fly to an island 5,000 miles away for a holiday. How many trees would you need to plant to offset or make up for the CO₂ emissions produced by the flight?",
    options: [
      { id: "A", label: "0.2" },
      { id: "B", label: "20" },
      { id: "C", label: "2" },
    ],
    answers: ["C"],
  },
  {
    id: "u16-11-2",
    prompt: "Which is the most environmentally friendly way to clean your clothes?",
    options: [
      { id: "A", label: "Hand-wash the clothes in hot water." },
      { id: "B", label: "Take them to the dry cleaners." },
      { id: "C", label: "Machine-wash the clothes in cold water." },
    ],
    answers: ["C"],
  },
  {
    id: "u16-11-3",
    prompt:
      "You are tidying up your house in the evening, going back and forth between the bedroom, kitchen and living room, spending five to ten minutes in each room as you sort out the clutter. What is the best way to make sure your lights aren't needlessly wasting energy?",
    options: [
      {
        id: "A",
        label: "Keep the lights on as you go from room to room until the job is done.",
      },
      {
        id: "B",
        label: "Turn the lights off every time you leave a room and then on again when you return.",
      },
    ],
    answers: ["B"],
  },
  {
    id: "u16-11-4",
    prompt:
      "You decide to cook a baked potato for lunch. Which is the most energy-efficient way of cooking the potato?",
    options: [
      { id: "A", label: "Put it in an electric oven to cook slowly for an hour." },
      { id: "B", label: "Quickly zap it in the microwave." },
    ],
    answers: ["B"],
  },
  {
    id: "u16-11-5",
    prompt:
      "You want to really make a significant contribution to the reduction of CO₂ emissions. Which of these would be of the most benefit over the course of a year?",
    options: [
      { id: "A", label: "Taking the train instead of driving a car." },
      {
        id: "B",
        label: "Hanging your washing out to dry rather than using the tumble dryer.",
      },
      { id: "C", label: "Working from home one day a week." },
    ],
    answers: ["A"],
  },
] as const;

/** Book §1.2 — letters heard on Track 16 for the §1.1 quiz (key: C C B B A). */
export const UNIT_16_EX_1_2 = [
  { id: "1", answers: ["C"] },
  { id: "2", answers: ["C"] },
  { id: "3", answers: ["B"] },
  { id: "4", answers: ["B"] },
  { id: "5", answers: ["A"] },
] as const;

/** Book §1.3 — free cloze from the recording script vocabulary (p. 84). */
export const UNIT_16_EX_1_3 = [
  { id: "1", answers: ["save", "conserve"] },
  { id: "2", answers: ["efficient"] },
  { id: "3", answers: ["effect", "impact"] },
  { id: "4", answers: ["atmosphere"] },
  { id: "5", answers: ["absorb"] },
  { id: "6", answers: ["counter", "offset"] },
  { id: "7", answers: ["offset", "counter"] },
] as const;

/** Continuous cloze template with `{{id}}` gaps (same pattern as BankCloze). */
export const UNIT_16_EX_1_3_TEXT = `If we want to {{1}} energy then we need to change the way we behave. We need to buy appliances that are more energy {{2}} and limit the amount of time we use them. To reduce the {{3}} the greenhouse gases have on our {{4}} we should plant more trees. Trees can {{5}} carbon dioxide and so they help to {{6}} the fumes produced by our cars. Turning off lights even for a few minutes can {{7}} the negative effects of turning them on again later.`;

/** Book §2.1 — The future of energy (p. 85). */
export const UNIT_16_FUTURE_OF_ENERGY = `CO₂ plays a critical role in maintaining the balance in the Earth's atmosphere and the air that we breathe. It is also a waste product of the fossil fuels that almost every person on the planet uses for transport and other energy requirements. Because we create CO₂ every time we drive a car, cook a meal or turn on a light, and because the gas lasts around a century in the atmosphere, the proportion of CO₂ in the atmosphere is rapidly increasing.

The best evidence indicates that we need to reduce carbon dioxide emissions by 70 per cent by 2050. If you own a four-wheel-drive car and replace it with a hybrid car — a car that is powered by a combination of electricity and petrol — or a smaller standard-fuel car, you can achieve a reduction of that magnitude in a day rather than half a century. Unfortunately, our past history of change is considerably slower than this. Samuel Bowser first invented the petrol pump in 1885 but it wasn't until 1988 that all new cars manufactured in the UK were required to use unleaded petrol only.

Not only do fossil fuels pose an environmental hazard but there is also a pressing need to find an alternative energy source that is renewable. Opinions as to how much oil remains vary considerably. Some say that the Earth has produced only 18 per cent of its potential yield of oil; others say supplies may run out as early as 2015. Many countries are exploring alternative energy sources such as solar energy or wind power, which uses large turbines to capture the energy of the wind.`;

export const UNIT_16_EX_2_1 = [
  {
    id: "1",
    before: "How do you write CO₂ in full? ",
    after: "",
    answers: ["carbon dioxide"],
  },
  {
    id: "2",
    before: "What do we call fuels such as coal and oil? ",
    after: "",
    answers: ["fossil fuels"],
  },
  {
    id: "3",
    before: "What are two names for the substance that comes out of the exhaust of a car? ",
    after: "",
    answers: [
      "exhaust fumes",
      "emissions",
      "exhaust fumes / emissions",
      "emissions / exhaust fumes",
    ],
  },
  {
    id: "4",
    before: "What do we call fuels that can be produced at any time? ",
    after: "",
    answers: ["renewable"],
  },
  {
    id: "5",
    before: "Name two types of alternative energy. ",
    after: "",
    answers: [
      "solar power, wind power",
      "wind power, solar power",
      "solar power and wind power",
      "wind power and solar power",
      "solar energy, wind power",
      "wind power, solar energy",
      "solar energy and wind power",
      "wind power and solar energy",
    ],
  },
] as const;

export const UNIT_16_EX_2_1_MCQ = [
  {
    id: "u16-21-6",
    prompt: "What is a turbine most similar to?",
    options: [
      { id: "A", label: "a large engine" },
      { id: "B", label: "a windmill" },
      { id: "C", label: "a car" },
    ],
    answers: ["B"],
  },
] as const;

/** Book §2.2 word bank (p. 85). */
export const UNIT_16_EX_2_2_BANK = [
  "alternative",
  "converting",
  "eco-friendly",
  "emit",
  "engine",
  "fuel",
  "fumes",
  "greenhouse gases",
  "plant",
  "solar",
] as const;

export const UNIT_16_EX_2_2 = [
  { id: "1", answers: ["fumes"] },
  { id: "2", answers: ["alternative", "eco-friendly"] },
  { id: "3", answers: ["eco-friendly", "alternative"] },
  { id: "4", answers: ["solar"] },
  { id: "5", answers: ["emit"] },
  { id: "6", answers: ["greenhouse gases"] },
  { id: "7", answers: ["converting"] },
  { id: "8", answers: ["plant"] },
  { id: "9", answers: ["fuel"] },
  { id: "10", answers: ["engine"] },
] as const;

/** Book §2.2 — Fuelling our cars (p. 85). */
export const UNIT_16_EX_2_2_TEXT = `Our love of the fuel-burning car with its poisonous exhaust {{1}} has had a devastating effect both on our environment and on oil supplies. It is unlikely we will abandon our cars in large enough numbers to resolve this problem, so there is a pressing need to find an {{2}} fuel. Many car companies are exploring {{3}} energy sources. __Hybrid cars were first developed in 1997__ and these are likely to become more commonplace in the future. Hydrogen vehicles that use {{4}} panels to extract hydrogen from water are also likely to be readily available in the near future. These vehicles {{5}} only water vapour and so do not contribute to {{6}}. However, critics say that building a network of fuelling stations and {{7}} existing petrol stations to hydrogen will prove too costly and will limit this vehicle's potential. Nevertheless, countries such as the US, Germany, Japan and Iceland already have ambitious hydrogen plans.

Others believe that biofuels are the future. These fuels are based on {{8}} oils and so can be grown. The concept of using vegetable oil as a {{9}} dates back to 1895 when Dr Rudolf Diesel developed the first diesel {{10}} to run on vegetable oil. He demonstrated his engine at the World Exhibition in Paris in 1900 and described an experiment using peanut oil as fuel in his engine. In 1912, Diesel said, 'The use of vegetable oils for engine fuels may seem insignificant today. But such oils may become in the course of time as important as petroleum and the coal tar products of the present time.'`;

/** Book §2.3 — True / False from Fuelling our cars (p. 86). Q1 is the worked example. */
export const UNIT_16_EX_2_3 = [
  {
    id: "1",
    prompt: "Cars that run on electricity and petrol appeared in 1997.",
    answers: ["True"],
    example: true,
  },
  {
    id: "2",
    prompt: "Water is produced from the exhausts of hydrogen cars.",
    answers: ["True"],
  },
  {
    id: "3",
    prompt:
      "It will be relatively inexpensive to change current petrol stations for hydrogen cars.",
    answers: ["False"],
  },
  {
    id: "4",
    prompt: "Biofuels are non-renewable.",
    answers: ["False"],
  },
  {
    id: "5",
    prompt: "In 1912 diesel was seen as an important fuel source.",
    answers: ["False"],
  },
] as const;

/** Book §2.4 odd one out (p. 86). Q1 is the worked example. */
export const UNIT_16_EX_2_4 = [
  {
    words: ["curb", "limit", "promote", "restrict"] as const,
    answers: ["promote"],
    why: "The other words mean 'to reduce'.",
    example: true,
  },
  {
    words: ["electricity", "nuclear energy", "solar energy", "wind power"] as const,
    answers: ["electricity"],
    why: "The others are all alternative energy sources and are renewable.",
  },
  {
    words: ["economical", "effective", "efficient", "emission"] as const,
    answers: ["emission"],
    why: "The others are all adjectives that describe reduced energy use.",
  },
  {
    words: ["carbon", "fuel", "gas", "petrol"] as const,
    answers: ["carbon"],
    why: "The others are all different terms used for petrol.",
  },
  {
    words: ["emit", "discharge", "release", "retain"] as const,
    answers: ["retain"],
    why: "Retain means to keep or store; the others all mean the opposite.",
  },
  {
    words: ["renewable", "disposable", "rechargeable"] as const,
    answers: ["disposable"],
    why: "This means that you throw it away; the others can be made again.",
  },
  {
    words: ["diminish", "dwindle", "deplete", "drastic"] as const,
    answers: ["drastic"],
    why: "This is an adjective meaning severe; the others are all verbs meaning decrease.",
  },
  {
    words: ["consume", "extend", "exhaust", "expend"] as const,
    answers: ["extend"],
    why: "This means to cause something to last longer; the others mean to use or use up.",
  },
  {
    words: ["conserve", "preserve", "reserve", "save"] as const,
    answers: ["reserve"],
    why: "This means to book a table or a seat, or to keep something for a particular time, but cannot be used with energy. The others all mean the same as save and can be used with the word energy.",
  },
] as const;

export const UNIT_16_EX_2_5 = [
  "Do you think that you waste too much energy in the home?",
  "What can the government do to encourage people to save energy?",
  "Why do you think people prefer to drive a car instead of using public transport?",
  "Do you feel optimistic about the future in terms of energy?",
  "What changes do you think will happen in the next 20 years?",
] as const;

/** Academic Reading passage (book pp. 87–88). */
export const UNIT_16_READING_PASSAGE = `America is abuzz with talk of replacing imported oil with 'biofuels' produced from homegrown materials. The US Environmental Protection Agency recently honoured famous country and western singer Willie Nelson for his efforts to promote the use of biodiesel through his own 'BioWillie' brand, a vegetable oil-based fuel which is now being distributed at filling stations nationally. Clearly, many hurdles stand in the way of making such biofuels commercially viable with traditional sources. Indeed, it remains very difficult to forecast whether powering our vehicles with crop derivatives will ever be a truly economic proposition. Nevertheless, it is not too early to ponder what impact the widespread adoption of biofuels would have on our environment.

Michael S. Briggs, a biodiesel advocate at the University of New Hampshire, has estimated that the United States would need about 140 billion gallons of biodiesel each year to replace all the petroleum-based transportation fuels currently being used. This calculation is premised on the idea that Americans could, over time, switch to using diesel vehicles, as European drivers are clearly doing – half of the new cars sold there now run on standard diesel. Although one could make a similar appraisal for the amount of sugar-derived ethanol needed to meet our needs, it is unlikely that drivers would ever want to fill up their tanks entirely with ethanol, which contains only two-thirds of the energy of gasoline, whereas biodiesel is only 2 per cent less fuel-efficient than petroleum-based diesel. Hence a switch to biofuels would demand no new technology and would not significantly reduce the driving range of a car or truck.

The main source of biodiesel is plant oil derived from crops such as rapeseed. An acre of rapeseed could provide about 100 gallons of biodiesel per year. To fuel America in this way would thus require 1.4 billion acres of rapeseed fields. This number is a sizeable fraction of the total US land area (2.4 billion acres) and considerably more than the 400 million acres currently under cultivation. Consequently, the burden on freshwater supplies and the general disruption that would accompany such a switch in fuel sources would be immense.

Such calculations are sobering. They suggest that weaning ourselves off petroleum fuels and growing rapeseed instead would be an environmental catastrophe. Are more productive oil crops the answer? Oil palms currently top the list because they can provide enough oil to produce about 500 gallons of biodiesel per acre per year, which reduces the land requirement fivefold. Yet its cultivation demands a tropical climate, and its large-scale production, which currently comes from such countries as Malaysia and Indonesia, is a significant factor in the ongoing destruction of what rainforest remains there. Conservationists have been warning that palm oil production poses a dire threat to the dwindling population of orang-utans, for example, which exist only in the wild in Borneo and Sumatra. So here again, the prospect of dedicating sufficient land to growing feedstock for the world's transportation needs promises to be an environmental nightmare.

There is, however, a 'crop' that is widely recognised as having the potential to meet the demands of a biodiesel-based transportation fleet without devastating the natural landscape: algae. Algae is a single-celled plant, some varieties of which can contain 50 per cent or more oil. They also grow much more rapidly than ordinary plants and can double in quantity within several hours.

The US Department of Energy funded considerable research on biofuel production using algae after the oil problems of the 1970s, an effort known as the Aquatic Species Program. Although this programme was terminated in the 1990s, a lot of experience was gained through research and various demonstration projects. The results suggested that algae can be grown in sufficient density to produce several thousand gallons of biodiesel per acre per year – a full order of magnitude better than can be expected using palm oil and two orders of magnitude better than soybeans.

It is not surprising then that many scientists and entrepreneurs are once again looking hard at the prospects for using algae to produce transportation fuels and sizeable amounts of money are being invested in various schemes for doing so. David Bayless, a professor of mechanical engineering at Ohio University, has been working with scientists to engineer a device that can grow cyanobacteria (blue-green algae). It uses carbon dioxide from the gases emitted from power-plant chimneys and sunlight that is distributed to the growing surfaces through optical fibres. Bayless uses an enclosed bioreactor and claims to be able to produce as much as 60 grams of biomass per square metre of growing surface per day.

Another recent effort is being carried out in San Diego by KentSeaTech Corporation. This company gained experience growing algae as a part of its aquaculture operations so was quick to respond when the California state government started looking for ways to treat the huge quantities of nutrient-laden water which runs off from adjacent farm lands. 'It's no real difficult feat to turn nutrients into algae,' says director of research Jon Van Olst, 'but how do you get it out of the water?' This is what Van Olst and his co-workers have been trying to achieve.

The people working on these ventures are clearly eager to make growing algae a commercial success. Yet it is not hard to find experts who view such prospects as dim indeed. John Benemann, a private consultant in California, has decades of experience in this area. He is particularly sceptical about attempts to make algae production more economical by using enclosed bioreactors rather than open ponds. He points out that Japan spent hundreds of millions of dollars on such research, which never went anywhere. Even Van Olst has serious reservations. 'It may work,' he says, 'but it is going to take a while and a lot of research before we get anywhere.'`;

export const UNIT_16_CLASSIFY_OPTIONS = [
  { id: "A", label: "biodiesel" },
  { id: "B", label: "ethanol" },
  { id: "C", label: "ordinary diesel" },
] as const;

export const UNIT_16_CLASSIFY = [
  { prompt: "Produced by a popular American entertainer.", answers: ["A"] },
  { prompt: "50% of new cars in Europe use this fuel.", answers: ["C"] },
  { prompt: "Provides two thirds of the power of standard petrol.", answers: ["B"] },
  {
    prompt: "Your car's performance will be almost unchanged if you change to this fuel.",
    answers: ["A"],
  },
  { prompt: "Production can have a negative impact on water resources.", answers: ["A"] },
] as const;

/** Book Yes / No / Not given (pp. 89). */
export const UNIT_16_YNNG_CHOICES = ["Yes", "No", "Not given"] as const;

export const UNIT_16_YNNG = [
  { prompt: "2% of Americans already use biodiesel.", answers: ["Not given"] },
  {
    prompt: "At present in America, 400 million acres of land are used for agriculture.",
    answers: ["Yes"],
  },
  {
    prompt: "The use of palm oil as a fuel source will require more land than using rapeseed oil.",
    answers: ["No"],
  },
  {
    prompt: "Growing biodiesel crops has had a positive effect on local wildlife in some areas.",
    answers: ["No"],
  },
  {
    prompt: "One advantage of algae is the speed with which it grows.",
    answers: ["Yes"],
  },
  {
    prompt: "David Bayless believes that algae can produce more energy than solar power.",
    answers: ["Not given"],
  },
  {
    prompt: "It is easy to grow algae using agricultural waste water.",
    answers: ["Yes"],
  },
] as const;

export const UNIT_16_TEST_MCQ = [
  {
    id: "u16-q13",
    prompt: "What is the main purpose of this article?",
    options: [
      { id: "A", label: "To prove that biofuels could totally replace petrol in America." },
      { id: "B", label: "To examine the environmental impact of standard fuel sources." },
      {
        id: "C",
        label: "To assess the advantages and disadvantages of different types of fuel.",
      },
      {
        id: "D",
        label: "To show that an international effort is required to solve the fuel crisis.",
      },
    ],
    answers: ["C"],
  },
] as const;
