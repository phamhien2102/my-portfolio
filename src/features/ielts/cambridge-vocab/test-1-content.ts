/** Progress Test One — Units 1–5 vocabulary check. */

export type ProgressMcq = {
  prompt: string;
  options: readonly string[];
  answers: readonly string[];
  unit: number;
};

export const TEST_1_MCQ: readonly ProgressMcq[] = [
  {
    prompt: "My company has _____ a new approach to staff meetings. We now have them standing up!",
    options: ["A adapted", "B adopted", "C addressed", "D admitted"],
    answers: ["B"],
    unit: 1,
  },
  {
    prompt: "You can tell a lot by the way members of a family _____ with each other.",
    options: ["A identify", "B interact", "C relative", "D understand"],
    answers: ["B"],
    unit: 1,
  },
  {
    prompt: "We were unable to reach an agreement because of the _____ between the two groups.",
    options: ["A contact", "B concern", "C connection", "D conflict"],
    answers: ["D"],
    unit: 1,
  },
  {
    prompt:
      "If we don't _____ the artistic skills of young children they are far less creative as adults.",
    options: ["A nurture", "B nature", "C provide", "D prevent"],
    answers: ["A"],
    unit: 1,
  },
  {
    prompt: "There is a very clear relationship _____ education and academic success.",
    options: ["A about", "B between", "C for", "D in"],
    answers: ["B"],
    unit: 1,
  },
  {
    prompt: "I have a very close relationship _____ my mother.",
    options: ["A to", "B with", "C of", "D for"],
    answers: ["B"],
    unit: 1,
  },
  {
    prompt: "The _____ to make quick decisions is vital in an emergency.",
    options: ["A ability", "B knowledge", "C skill", "D talent"],
    answers: ["A"],
    unit: 2,
  },
  {
    prompt: "In my country people use their hands and _____ a lot when they talk.",
    options: ["A show", "B tell", "C gesture", "D imitate"],
    answers: ["C"],
    unit: 2,
  },
  {
    prompt: "I have very fond _____ of my time in Spain.",
    options: ["A memorise", "B minds", "C souvenirs", "D memories"],
    answers: ["D"],
    unit: 2,
  },
  {
    prompt: "Children need to learn to accept the consequences _____ their actions.",
    options: ["A of", "B or", "C in", "D by"],
    answers: ["A"],
    unit: 2,
  },
  {
    prompt:
      "My older brother is very _____ for his age. He still needs my parents to help him with everything.",
    options: ["A mature", "B maturity", "C immature", "D immaturity"],
    answers: ["C"],
    unit: 2,
  },
  {
    prompt: "Everyone should travel; it really _____ the mind.",
    options: ["A broadens", "B develops", "C opens", "D widens"],
    answers: ["A"],
    unit: 2,
  },
  {
    prompt: "I can't eat peanuts because I'm _____ to them.",
    options: ["A allergy", "B allergic", "C appetite", "D infection"],
    answers: ["B"],
    unit: 3,
  },
  {
    prompt: "Some forms of this disease are _____ and can last for five years or more.",
    options: ["A chronic", "B acute", "C moderate", "D obese"],
    answers: ["A"],
    unit: 3,
  },
  {
    prompt: "Unfortunately, scientists have been unable to find a _____ for this complaint.",
    options: ["A prevention", "B disorder", "C therapy", "D cure"],
    answers: ["D"],
    unit: 3,
  },
  {
    prompt: "The man was put into an isolation ward because the disease was highly _____.",
    options: ["A infected", "B infectious", "C harmful", "D harmed"],
    answers: ["B"],
    unit: 3,
  },
  {
    prompt:
      "After several hours the doctor was finally able to give us his _____. John had broken his ankle.",
    options: ["A diagnosis", "B disease", "C symptoms", "D signs"],
    answers: ["A"],
    unit: 3,
  },
  {
    prompt: "Eating fatty foods can damage your _____.",
    options: ["A healthy", "B health", "C harmful", "D unhealthy"],
    answers: ["B"],
    unit: 3,
  },
  {
    prompt: "You can't always play it safe. Sometimes you need to _____ a risk.",
    options: ["A have", "B make", "C put", "D take"],
    answers: ["D"],
    unit: 4,
  },
  {
    prompt: "It's important to set yourself clear _____ so you know what you are aiming for.",
    options: ["A ambitions", "B goals", "C decisions", "D opportunities"],
    answers: ["B"],
    unit: 4,
  },
  {
    prompt: "She is very _____. All she cares about is clothes and expensive cars.",
    options: ["A realistic", "B optimistic", "C materialistic", "D pessimistic"],
    answers: ["C"],
    unit: 4,
  },
  {
    prompt: "I like making things with my own hands. It gives me a lot of _____.",
    options: ["A satisfaction", "B exhaustion", "C fulfilment", "D creation"],
    answers: ["A"],
    unit: 4,
  },
  {
    prompt: "I always try to keep a positive _____ on life.",
    options: ["A overview", "B overlook", "C outlook", "D insight"],
    answers: ["C"],
    unit: 4,
  },
  {
    prompt: "The cost of _____ has risen dramatically in the last few years.",
    options: ["A life", "B live", "C lives", "D living"],
    answers: ["D"],
    unit: 4,
  },
  {
    prompt: "The researchers _____ many experiments to find the most effective materials.",
    options: ["A confirmed", "B conducted", "C considered", "D concerned"],
    answers: ["B"],
    unit: 5,
  },
  {
    prompt:
      "Children who do not learn to read before they finish _____ school struggle throughout the rest of their education.",
    options: ["A primary", "B first", "C nursery", "D kindergarten"],
    answers: ["A"],
    unit: 5,
  },
  {
    prompt: "My tutor has some very interesting _____ on how students learn.",
    options: ["A topics", "B thesis", "C themes", "D theories"],
    answers: ["D"],
    unit: 5,
  },
  {
    prompt: "We had to cancel the project due to lack of _____.",
    options: ["A findings", "B funding", "C limits", "D controversy"],
    answers: ["B"],
    unit: 5,
  },
  {
    prompt: "We had to cover the rest of the _____ ourselves while our teacher was ill.",
    options: ["A contents", "B current", "C syllable", "D syllabus"],
    answers: ["D"],
    unit: 5,
  },
  {
    prompt: "I can already speak three languages, but I'd really like to _____ to speak Chinese.",
    options: ["A know", "B study", "C learn", "D teach"],
    answers: ["C"],
    unit: 5,
  },
] as const;
