/** Unit 3 · Keeping fit — book pp. 16–21. */

export const UNIT_3_DIET_BANK =
  "factors · ingredients · maintain · nutrients · overeating · overweight · servings · variety";

export const UNIT_3_FOODS = [
  "cakes or chocolate",
  "fried fast foods",
  "fish",
  "fruit",
  "meat",
  "vegetables",
] as const;

export const UNIT_3_FOOD_FREQ = [
  "at least once a day",
  "a few times a week",
  "once a week",
  "rarely / never",
] as const;

export const UNIT_3_EX_1_2 = [
  {
    id: "u3-12-1",
    before: "Make sure that you eat a ",
    after: " of foods. It is important to eat from all five food groups.",
    answers: ["variety"],
  },
  {
    id: "u3-12-2",
    before: "These contain vital ",
    after: " and leading dietitians recommend eating at least two servings of fruit…",
    answers: ["nutrients"],
  },
  {
    id: "u3-12-3",
    before: "…eating at least two ",
    after: " of fruit and three of vegetables every day.",
    answers: ["servings"],
  },
  {
    id: "u3-12-4",
    before: "Try to ",
    after: " a healthy weight.",
    answers: ["maintain"],
  },
  {
    id: "u3-12-5",
    before: "…as many health problems as being ",
    after: ".",
    answers: ["overweight"],
  },
  {
    id: "u3-12-6",
    before: "…depends on many different ",
    after: " including your age, height and sex.",
    answers: ["factors"],
  },
  {
    id: "u3-12-7",
    before: "Skipping meals can lead to ",
    after: " as you will be much hungrier later…",
    answers: ["overeating"],
  },
  {
    id: "u3-12-8",
    before: "…do check the ",
    after: " on food labels…",
    answers: ["ingredients"],
  },
] as const;

export const UNIT_3_EX_1_3 = [
  { prompt: "very important", answers: ["vital"] },
  { prompt: "food scientists", answers: ["dietitians", "dieticians"] },
  { prompt: "neither small nor large", answers: ["moderate"] },
  { prompt: "servings", answers: ["portions"] },
  { prompt: "missing out on", answers: ["skipping"] },
  { prompt: "limit", answers: ["curb"] },
  { prompt: "desire to eat", answers: ["appetite"] },
  { prompt: "totally remove", answers: ["eliminate"] },
  {
    prompt: "a condition that causes illness if you eat certain foods",
    answers: ["allergy"],
  },
  { prompt: "activate", answers: ["trigger"] },
] as const;

export const UNIT_3_EX_2_1 = [
  {
    id: "u3-21-1",
    before: "The heart is a ",
    after: ".",
    answers: ["muscle"],
  },
  {
    id: "u3-21-2",
    before: "A diet high in ",
    after: " can slow down the",
    answers: ["fat"],
  },
  {
    id: "u3-21-3",
    before: "",
    after: " and lead to heart problems.",
    answers: ["blood flow"],
  },
  {
    id: "u3-21-4",
    before: "A heart attack is caused when an artery that ",
    after: " to the heart becomes",
    answers: ["carries blood"],
  },
  {
    id: "u3-21-5",
    before: "",
    after: ".",
    answers: ["blocked"],
  },
  {
    id: "u3-21-6",
    before: "Patients must be given ",
    after: " immediately.",
    answers: ["treatment"],
  },
  {
    id: "u3-21-7",
    before: "A stroke is caused when there is a blockage in an artery that leads to the ",
    after: ".",
    answers: ["brain"],
  },
  {
    id: "u3-21-8",
    before: "A stroke can have a major effect on your body and as yet there is no ",
    after: ".",
    answers: ["cure"],
  },
  {
    id: "u3-21-9",
    before: "A healthy diet will keep your arteries ",
    after: " and can lower the",
    answers: ["clear"],
  },
  {
    id: "u3-21-10",
    before: "",
    after: " of a stroke or heart attack.",
    answers: ["risk"],
  },
] as const;

export const UNIT_3_EX_2_2_AEROBIC = [
  "walking",
  "jogging",
  "running",
  "swimming",
  "cycling",
] as const;

export const UNIT_3_EX_2_2_SYNONYMS = [
  { letter: "A", prompt: "in a fixed pattern", answers: ["regular"] },
  { letter: "B", prompt: "quickly", answers: ["briskly"] },
  { letter: "C", prompt: "little by little", answers: ["gradually"] },
  { letter: "D", prompt: "a strong suggestion", answers: ["recommendation"] },
  { letter: "E", prompt: "speed", answers: ["pace"] },
  { letter: "F", prompt: "doing something to excess", answers: ["overdoing"] },
  { letter: "G", prompt: "get better", answers: ["recover"] },
  { letter: "H", prompt: "every second one", answers: ["alternate"] },
] as const;

export type Unit3WordRow = {
  noun?: string | readonly string[];
  verb?: string | readonly string[] | "shaded";
  adjective?: string | readonly string[];
  verbOpp?: readonly string[];
  adjOpp?: readonly string[];
  /** Given fixed cell (not a gap). */
  nounFixed?: boolean;
  verbFixed?: boolean;
  adjFixed?: boolean;
};

export const UNIT_3_WORD_BUILDING: readonly Unit3WordRow[] = [
  { noun: "allergy", nounFixed: true, verb: "shaded", adjective: ["allergic"] },
  {
    noun: ["benefit"],
    verb: ["benefit"],
    adjective: ["beneficial"],
  },
  {
    noun: ["harm"],
    verb: ["harm"],
    adjective: ["harmful"],
    adjOpp: ["harmless"],
  },
  {
    noun: "health",
    nounFixed: true,
    verb: "shaded",
    adjective: ["healthy"],
    adjOpp: ["unhealthy"],
  },
  {
    noun: ["infection"],
    verb: ["infect"],
    verbOpp: ["disinfect"],
    adjective: ["infectious"],
  },
  {
    noun: ["nutrition"],
    verb: ["nourish"],
    adjective: ["nutritious"],
  },
  {
    noun: ["obesity"],
    verb: "shaded",
    adjective: "obese",
    adjFixed: true,
  },
  {
    noun: ["prevention"],
    verb: "prevent",
    verbFixed: true,
    adjective: ["preventable"],
  },
  {
    noun: ["recommendation"],
    verb: ["recommend"],
    adjective: "recommended",
    adjFixed: true,
  },
  {
    noun: "variety",
    nounFixed: true,
    verb: ["vary"],
    adjective: ["various", "varied"],
  },
];

export const UNIT_3_EX_4_1_UNVOICED = [
  "bath",
  "birth",
  "breath",
  "death",
  "growth",
  "health",
  "mouth (n)",
  "teeth",
] as const;

export const UNIT_3_EX_4_1_VOICED = ["bathe", "breathe", "mouth (v)", "teethe", "writhe"] as const;

export const UNIT_3_EX_4_1_BANK = [
  "bath",
  "bathe",
  "birth",
  "breath",
  "breathe",
  "death",
  "growth",
  "health",
  "mouth (v)",
  "mouth (n)",
  "teeth",
  "teethe",
  "writhe",
] as const;

export const UNIT_3_EX_4_2 = [
  {
    id: "u3-42-1",
    before: "I took a deep ",
    after: " before diving into the water.",
    answers: ["breath"],
  },
  {
    id: "u3-42-2a",
    before: "The baby is crying because he’s ",
    after: ".",
    answers: ["teething"],
  },
  {
    id: "u3-42-2b",
    before: "He got two new ",
    after: " only yesterday.",
    answers: ["teeth"],
  },
  {
    id: "u3-42-3",
    before: "Old people should take care of their ",
    after: ".",
    answers: ["health"],
  },
  {
    id: "u3-42-4",
    before: "He’s been so happy since the ",
    after: " of his son.",
    answers: ["birth"],
  },
  {
    id: "u3-42-5",
    before: "The pain was so bad she was ",
    after: " in agony.",
    answers: ["writhing"],
  },
  {
    id: "u3-42-6",
    before: "He can’t ",
    after: ". You need to get him to hospital.",
    answers: ["breathe"],
  },
] as const;

export const UNIT_3_EX_5 = [
  {
    id: "1",
    italic: "good for your body",
    answers: ["nutritious"],
  },
  {
    id: "2",
    italic: "a lot of different",
    answers: ["variety of", "a variety of"],
  },
  {
    id: "3",
    italic: "very, very important",
    answers: ["vital"],
  },
  {
    id: "4",
    italic: "fat",
    answers: ["overweight"],
  },
  {
    id: "5",
    italic: "stop",
    answers: ["prevent"],
  },
  {
    id: "6",
    italic: "people getting too fat",
    answers: ["obesity"],
  },
  {
    id: "7",
    italic: "strongly advise",
    answers: ["recommend"],
  },
  {
    id: "8",
    italic: "swap fast food with fresh food on every second day",
    answers: ["alternate"],
  },
] as const;

export const UNIT_3_EX_5_ESSAY = `In our modern world we often look for quick solutions to our problems. We expect to be able to achieve a great deal with little effort. But I don't believe we can apply this notion to our diet and still remain healthy. Preparing a healthy meal can take a lot of time. First you need to have fresh ingredients. Pre-packaged foods can contain a lot of unhealthy additives and so they are not as (1) good for your body as fresh food. You also need to make sure to include (2) a lot of different foods to make sure that you receive all of the vitamins and minerals that are (3) very, very important to a healthy diet. It is not surprising then that some people want to find a simple solution to this in the form of a pill.

Fast foods are very high in fat, sugar and salt and so we should eat them in small amounts. For some people, however, these foods have become their staple diet and as a result they are (4) fat. If we want to (5) stop this from becoming an even bigger problem in the future then we need to address this situation now. While vitamin tablets may be of some benefit, they are unlikely to be effective in the fight against (6) people getting too fat.

Health authorities need to increase public awareness of these issues, but we also need to be realistic. Fast food is popular not only because it is convenient but also because it is tasty. Perhaps we should (7) strongly advise that people who eat fast food every day should at least (8) swap fast food with fresh food on every second day. Finally, we eat for pleasure as well as nutrition and for this reason I believe that pills will never replace well-cooked food.`;

export const UNIT_3_EX_6 = [
  "Do you think young people are more or less fit than 50 years ago? (Why? / Why not?)",
  "In what way is your diet different from when you were a young child?",
  "What changes do you think will occur in our diet in the future?",
] as const;

export const UNIT_3_READING_TITLE = "The causes, diagnosis and prevention of stress";

export const UNIT_3_READING = `In prehistoric times, the physical changes in response to stress were an essential adaptation for meeting natural threats. Even in the modern world, the stress response can be an asset for raising levels of performance during critical events such as sports activities, important meetings, or in situations of actual danger or crisis. If stress becomes persistent and low-level, however, all parts of the body’s stress apparatus (the brain, heart, lungs, vessels and muscles) become chronically over- or under-activated. This may produce physical or psychological damage over time. Acute stress can also be harmful in certain situations.

Psychological effects of stress

Studies suggest that the inability to deal with stress is associated with the onset of depression or anxiety. In one study, two-thirds of subjects who experienced a stressful situation had nearly six times the risk of developing depression within that month. Some evidence suggests that repeated release of stress hormones disrupts normal levels of serotonin, the nerve chemical that is critical for feelings of well-being. Certainly, on a more obvious level, stress diminishes the quality of life by reducing feelings of pleasure and accomplishment, and relationships are often threatened.

Nevertheless, some stress may be beneficial. For example, although some research has suggested that stress may be a risk factor for suicide (a 2003 study found a higher risk for suicide in women reporting both low and very high stress), those with moderate stress levels had the lowest risk.

Heart disease

The effects of mental stress on heart disease are controversial. Stress can certainly influence the activity of the heart when it activates the sympathetic nervous system (the automatic part of the nervous system that affects many organs, including the heart). Such actions and others could theoretically negatively affect the heart in several different ways.

Nevertheless, evidence is still needed to confirm any clear-cut relationship between stress and heart disease. For example, a 2002 study in Scotland found no greater risk for actual heart disease or heart events even in men who reported higher mental stress. In fact, higher stress was associated with fewer heart events, although men with high stress levels did tend to complain of chest pain and to go to hospital for it more often than those with lower stress levels.

Evidence has linked stress to heart disease in men, particularly in work situations where they lack control. The association between stress and heart problems in women is weaker and there is some evidence that the ways women cope with stress may be more heart-protective. In one study, for example, men were more apt than women to use alcohol or eat less healthily in response to stress than women, which might account for their higher heart risks from stress. Different stress factors may affect genders differently. In one study, work stress was associated with a higher risk for heart disease in men, but marital stress – not work stress – was associated with more severe heart disease in women with existing heart problems.

Eating problems

Stress can have varying effects on eating problems and weight. Often stress is related to weight gain and obesity. Many people develop cravings for salt, fat and sugar to counteract tension and, thus, gain weight. Weight gain can occur even with a healthy diet in some people exposed to stress. In a 2000 study, lean women who gained weight in response to stress tended to be less able to adapt to and manage stressful conditions. The release of cortisol, a major stress hormone, appears to promote abdominal fat and may be the primary connection between stress and weight gain in such people.

In contrast, some people suffer a loss of appetite and consequently lose weight. In rare cases, stress may trigger hyperactivity of the thyroid gland, stimulating appetite but causing the body to burn up calories at a faster than normal rate. Chronically elevated levels of stress chemicals have been observed in patients with anorexia and bulimia. Some studies, however, have not found any strong link between stress and eating disorders.

Pain

Chronic pain caused by arthritis and other conditions may be intensified by stress. However, according to a study on patients with rheumatoid arthritis, stress management techniques do not appear to have much effect on arthritic pain. Some studies have clearly linked job dissatisfaction and depression to back pain, although it is still unclear if stress is a direct cause.

Tension-type headaches are frequently associated with stress and stressful events. Some research suggests that headache sufferers may actually have some biological predisposition for translating stress into muscle contractions.

Sleep disturbances

The tensions of unresolved stress frequently cause insomnia, generally keeping the stressed person awake or causing awakening in the middle of the night or early morning. In fact, evidence suggests that stress hormones can increase during sleep in anticipation of a specific waking time. However, there is some hope for sufferers in this area as relaxation therapy has been found to reduce stress levels and consequently improve the quality of sleep.`;

export const UNIT_3_TFNG = [
  {
    prompt: "Stress was originally an important way of keeping humans safe.",
    answers: ["True", "T", "true"],
  },
  {
    prompt: "If stress continues for a long time, all of the body’s organs are affected.",
    answers: ["True", "T", "true"],
  },
  {
    prompt:
      "The study into the psychological effects of stress involved people with a history of depression.",
    answers: ["Not Given", "NG", "not given"],
  },
  {
    prompt: "Increased stress causes the body to produce more serotonin.",
    answers: ["False", "F", "false"],
  },
] as const;

export const UNIT_3_MCQ = [
  {
    prompt: "The 2003 study into the link between stress and suicide found that",
    options: [
      { id: "A", label: "fewer women suffer from stress than men." },
      { id: "B", label: "stress reduces the risk of suicide in some women." },
      { id: "C", label: "a larger number of men commit suicide than women." },
      {
        id: "D",
        label: "women with low stress levels are less likely to commit suicide.",
      },
    ],
    answers: ["B"],
  },
  {
    prompt: "In 2002, a Scottish study showed that",
    options: [
      { id: "A", label: "there is a strong link between stress and heart problems." },
      { id: "B", label: "there is a link between high stress levels and hospital visits." },
      {
        id: "C",
        label: "a reduction in stress would reduce the risk of heart attacks.",
      },
      { id: "D", label: "men with high levels of stress felt no physical symptoms." },
    ],
    answers: ["B"],
  },
] as const;

export const UNIT_3_CLASSIFY_GENDER = [
  {
    prompt: "There may be a variety of causes of stress",
    answers: ["C"],
  },
  {
    prompt: "Their way of dealing with stress can protect the heart",
    answers: ["B"],
  },
  {
    prompt: "Increased heart disease is linked to stress at home",
    answers: ["B"],
  },
] as const;

export const UNIT_3_CLASSIFY_TOPIC = [
  {
    prompt: "The problem is reduced if stress is lowered",
    answers: ["C"],
  },
  {
    prompt: "An increase in the severity of this problem may be related to work",
    answers: ["A"],
  },
  {
    prompt: "Stress may cause levels to increase or decrease",
    answers: ["B"],
  },
  {
    prompt: "This problem may be the result of the body’s natural reaction to stress",
    answers: ["A"],
  },
] as const;
