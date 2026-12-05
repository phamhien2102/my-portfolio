import type { ReactNode } from "react";
import { WatchOut } from "./watch-out";

function HintBox({ children }: { children: ReactNode }) {
  return (
    <section className="d1-helpful-hints">
      <h3>Helpful hints</h3>
      {children}
    </section>
  );
}

function Phrases({ items, compact = false }: { items: string[]; compact?: boolean }) {
  return (
    <ul className={compact ? "d1-hint-phrases" : undefined}>
      {items.map((item) => (
        <li key={item}>
          <em>{item}</em>
        </li>
      ))}
    </ul>
  );
}

function TimeHints({
  tense,
  items,
  examples,
  wordsOnly = false,
}: {
  tense: string;
  items: string[];
  examples?: ReactNode[];
  wordsOnly?: boolean;
}) {
  return (
    <HintBox>
      <p>
        The {tense} is often used with the following {wordsOnly ? "words" : "words and phrases"}:
      </p>
      {examples ? (
        <ul className="d1-hint-examples">
          {items.map((item, index) => (
            <li key={item}>
              <em>{item}</em>
              <em>{examples[index]}</em>
            </li>
          ))}
        </ul>
      ) : (
        <Phrases items={items} compact={tense === "present continuous"} />
      )}
    </HintBox>
  );
}

const hints = {
  "d1-u1-present-simple": (
    <HintBox>
      <p>The present simple is often used with the following words and phrases:</p>
      <p className="d1-hint-group">
        <em>adverbs</em>
      </p>
      <Phrases compact items={["always", "usually", "often", "sometimes", "rarely", "never"]} />
      <p className="d1-hint-group">
        <em>phrases</em>
      </p>
      <Phrases
        items={[
          "every Monday/week/etc",
          "each Monday/week/etc",
          "once/twice a week/month/etc",
          "three times a week/month/etc",
        ]}
      />
      <p>
        Remember that these adverbs usually go before the verb, but <strong>after</strong> the verb{" "}
        <em>be</em>.
      </p>
      <ul>
        <li>
          <em>
            I <strong>often</strong> play football with my friends.
          </em>
        </li>
        <li>
          <em>
            I am <strong>often</strong> late for my piano lessons.
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u1-present-continuous": (
    <TimeHints
      tense="present continuous"
      items={["now", "right now", "at the moment", "today", "this week/month/etc"]}
    />
  ),
  "d1-u2-past-simple": (
    <TimeHints
      tense="past simple"
      items={[
        "yesterday",
        "last week/summer/year/etc",
        "in January/2001/etc",
        "an hour/a week/a year ago",
      ]}
    />
  ),
  "d1-u2-past-continuous": (
    <TimeHints
      tense="past continuous"
      items={["at that moment", "at one/two/etc o’clock", "while"]}
    />
  ),
  "d1-u4-pp-simple": (
    <TimeHints
      tense="present perfect simple"
      items={["for", "since", "just", "already", "yet", "ever", "never", "it’s the first time"]}
      examples={[
        <>
          She’s taught German here <strong>for</strong> over five years.
        </>,
        <>
          Mr Gray has taught French here <strong>since</strong> 2006.
        </>,
        <>
          We’ve <strong>just</strong> done this exercise.
        </>,
        <>
          We’ve <strong>already</strong> done this exercise.
        </>,
        <>
          We haven’t checked the answers <strong>yet</strong>.
        </>,
        <>
          Have you <strong>ever</strong> had guitar lessons?
        </>,
        <>
          I’ve <strong>never</strong> understood why they give us so much homework!
        </>,
        <>
          <strong>It’s the first time</strong> we’ve watched a video in class.
        </>,
      ]}
    />
  ),
  "d1-u4-pp-continuous": (
    <TimeHints
      tense="present perfect continuous"
      wordsOnly
      items={["for", "since", "just"]}
      examples={[
        <>
          I’ve been learning English <strong>for</strong> over three years.
        </>,
        <>
          He’s been learning Chinese <strong>since</strong> 2004.
        </>,
        <>
          I’ve <strong>just</strong> been reading the school newspaper.
        </>,
      ]}
    />
  ),
  "d1-u5-past-perf-simple": (
    <TimeHints
      tense="past perfect simple"
      items={["by", "by the time", "before", "after", "just", "when"]}
      examples={[
        <>
          I’d finished my homework <strong>by</strong> eight o’clock.
        </>,
        <>
          <strong>By the time</strong> I got to class, the lesson had started.
        </>,
        <>
          The teacher had checked the answers <strong>before</strong> the lesson.
        </>,
        <>
          I left <strong>after</strong> I’d finished the test.
        </>,
        <>
          Simon had <strong>just</strong> finished the test when the bell rang.
        </>,
        <>
          I left <strong>when</strong> I’d finished the test.
        </>,
      ]}
    />
  ),
  "d1-u5-past-perf-continuous": (
    <TimeHints
      tense="past perfect continuous"
      items={["for", "since", "before", "all day/night/etc"]}
      examples={[
        <>
          Tony had been studying <strong>for</strong> hours, so he had a headache.
        </>,
        <>
          She’d been hoping to win the competition <strong>since</strong> the summer.
        </>,
        <>
          We’d been talking about the Internet <strong>before</strong> the lesson started.
        </>,
        <>
          I’d been studying <strong>all day</strong>.
        </>,
      ]}
    />
  ),
  "d1-u8-time": (
    <>
      {[
        {
          preposition: "in",
          phrases: ["in a minute/an hour", "in front of", "in the middle (of)", "in the future"],
        },
        { preposition: "on", phrases: ["on the beach", "on the left/right", "on my birthday"] },
        {
          preposition: "at",
          phrases: ["at the moment", "at night", "at the top/bottom", "at the door/window"],
        },
      ].map(({ preposition, phrases }) => (
        <div key={preposition}>
          <HintBox>
            <p>
              We also use <em>{preposition}</em> in the following phrases:
            </p>
            <Phrases compact items={phrases} />
          </HintBox>
          <WatchOut chapter={`d1-u8-${preposition}`} />
        </div>
      ))}
    </>
  ),
  "d1-u10-form": (
    <HintBox>
      <p>
        If you are not sure how to form a passive sentence, think of the <strong>active</strong>{" "}
        sentence first.
      </p>
      <dl className="d1-hint-voice">
        <dt>Active sentence:</dt>
        <dd>
          <strong>
            Someone <u>stole</u> <u>my sister’s bike</u> yesterday.
          </strong>
        </dd>
        <dt>Passive sentence:</dt>
        <dd>
          <strong>
            <u>My sister’s bike</u> <u>was stolen</u> yesterday.
          </strong>
        </dd>
      </dl>
      <ul>
        <li>
          Look at the active sentence. The verb is <em>stole</em> and the object is{" "}
          <em>my sister’s bike</em>.
        </li>
        <li>
          The object of the active sentence (<em>my sister’s bike</em>) becomes the subject of the
          passive sentence.
          <br />
          <strong>
            <em>My sister’s bike</em>
          </strong>{" "}
          …
        </li>
        <li>
          Then we need the verb <em>be</em> in the same tense as the verb in the active sentence.
          Here, <em>stole</em> is past simple, so we need <em>was</em>.
          <br />
          <strong>
            <em>My sister’s bike was</em>
          </strong>{" "}
          …
        </li>
        <li>
          Then we need the past participle of the verb in the active sentence. The past participle
          of <em>steal</em> is <em>stolen</em>.
          <br />
          <strong>
            <em>My sister’s bike was stolen</em>
          </strong>{" "}
          …
        </li>
        <li>
          Finally, we finish the sentence in the right way.
          <br />
          <strong>
            <em>My sister’s bike was stolen yesterday.</em>
          </strong>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u13-countable": (
    <HintBox>
      <p>We use these words with countable nouns:</p>
      <Phrases items={["a, an", "many", "a few", "one, two, etc."]} />
      <p>We use these words with uncountable nouns:</p>
      <Phrases items={["a little", "much", "a bit of", "a piece of"]} />
      <p>We use these words with both uncountable nouns and plural countable nouns:</p>
      <Phrases items={["a lot of", "some", "lots of", "the"]} />
      <p>
        We can use <em>any</em> in questions and negative statements with both groups.
      </p>
      <ul>
        <li>
          <em>
            Have we got <strong>any</strong> homework today?
          </em>
        </li>
        <li>
          <em>
            There aren’t <strong>any</strong> eggs left.
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u16-forms": (
    <HintBox>
      <p>Use these forms to avoid repeating a noun:</p>
      <ul>
        <li>
          determiner + noun:{" "}
          <em>
            This is <strong>their</strong> house.
          </em>
        </li>
        <li>
          possessive pronoun alone:{" "}
          <em>
            This house is <strong>theirs</strong>.
          </em>
        </li>
        <li>
          reflexive pronoun when subject and object are the same:{" "}
          <em>
            She taught <strong>herself</strong>.
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u17-clauses": (
    <HintBox>
      <p>
        Use <strong>who</strong> for people, <strong>which</strong> for things,{" "}
        <strong>where</strong> for places and <strong>whose</strong> for possession.
      </p>
      <ul>
        <li>
          Defining:{" "}
          <em>
            The girl <strong>who lives next door</strong> is friendly.
          </em>
        </li>
        <li>
          Non-defining:{" "}
          <em>
            My brother, <strong>who lives in Paris</strong>, is visiting.
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u19-modals": (
    <HintBox>
      <p>
        Use <strong>can</strong> for present ability and permission, <strong>could</strong> for past
        ability or polite requests, and <strong>may</strong> for formal permission.
      </p>
      <p>
        For advice, use <strong>should + infinitive</strong> or{" "}
        <strong>ought to + infinitive</strong>. Use <strong>be able to</strong> for ability in other
        tenses.
      </p>
    </HintBox>
  ),
  "d1-u20-modals": (
    <HintBox>
      <p>
        In spoken English, <strong>have to</strong> is more common than <strong>must</strong>. Use{" "}
        <strong>must</strong> often in written notices and instructions.
      </p>
      <ul>
        <li>
          <em>
            Passengers <strong>must</strong> turn off their mobile phones.
          </em>
        </li>
        <li>
          <em>
            We <strong>have to</strong> pay the phone bill today.
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u23-question-tags": (
    <HintBox>
      <p>
        In sentences with <em>I am</em>, use <em>aren’t I?</em> In sentences with <em>I’m not</em>,
        use <em>am I?</em>
      </p>
      <ul>
        <li>
          <em>
            If I’m right, <strong>aren’t I?</strong>
          </em>
        </li>
        <li>
          <em>
            I’m not stupid, <strong>am I?</strong>
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u23-indirect-questions": (
    <HintBox>
      <p>
        After <em>Can/Could you tell me</em> or <em>Do you know</em>, use statement word order:
      </p>
      <Phrases
        items={["Could you tell me where the bank is?", "Do you know if Alison lives there?"]}
      />
    </HintBox>
  ),
  "d1-u28-overview": (
    <HintBox>
      <p>
        When a sentence starts with <em>if</em>, put a comma between the situation and the result.
      </p>
      <ul>
        <li>
          <em>
            <strong>If</strong> you join a gym, I’ll join too.
          </em>
        </li>
        <li>
          <em>
            I’ll join too <strong>if</strong> you join a gym.
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u28-zero-first": (
    <HintBox>
      <p>
        In the first conditional, other modal verbs can replace <strong>will</strong>, depending on
        the meaning. An imperative can also give an instruction.
      </p>
      <ul>
        <li>
          <em>
            If you get some rest, you <strong>might</strong> feel better tomorrow.
          </em>
        </li>
        <li>
          <em>
            If you don’t feel well, <strong>go</strong> home!
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u28-second": (
    <HintBox>
      <p>
        Use the second conditional to give advice with <em>If I were you</em> or{" "}
        <em>If I was you</em>. <em>If I were you</em> is more formal.
      </p>
      <ul>
        <li>
          <em>
            If I <strong>were</strong> you, I would eat less chocolate.
          </em>
        </li>
        <li>
          <em>
            If I <strong>was</strong> you, I’d eat less chocolate!
          </em>
        </li>
      </ul>
    </HintBox>
  ),
  "d1-u29-third-conditional": (
    <HintBox>
      <p>
        Use <strong>could have</strong> for past ability and <strong>might have</strong> for a
        possible, uncertain result.
      </p>
      <ul>
        <li>
          <em>
            If Mary had told me she was coming, I <strong>could have cooked</strong> a nice meal.
          </em>
        </li>
        <li>
          <em>
            If you had eaten a giant pizza, you <strong>might have been</strong> sick!
          </em>
        </li>
      </ul>
      <p>
        The third conditional refers to the past. The past simple in the second conditional refers
        to now or generally, not the past.
      </p>
    </HintBox>
  ),
  "d1-u31-forms": (
    <HintBox>
      <p>
        When the reporting verb is in the past, pronouns, verb tenses and time expressions may
        change to match the new point of view.
      </p>
      <p>
        <em>‘I’ll see you tomorrow,’ Ben said.</em> → Ben said he <strong>would</strong> see me{" "}
        <strong>the next day</strong>.
      </p>
      <p>Do not change past perfect or the modals would, should, could and might.</p>
    </HintBox>
  ),
  "d1-u32-forms": (
    <HintBox>
      <p>
        For yes/no questions, use <strong>if</strong> or <strong>whether</strong>:{" "}
        <em>She asked if/whether I was ready.</em>
      </p>
      <p>
        For commands and requests, remember the object before the infinitive:{" "}
        <em>
          He asked <strong>me to wait</strong>.
        </em>
      </p>
    </HintBox>
  ),
} satisfies Record<string, ReactNode>;

export function HelpfulHints({ chapter }: { chapter: string }) {
  return chapter in hints ? hints[chapter as keyof typeof hints] : null;
}
