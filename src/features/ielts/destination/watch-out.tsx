import type { ReactNode } from "react";

function Example({ children, incorrect = false }: { children: ReactNode; incorrect?: boolean }) {
  return (
    <span className="d1-watch-example">
      <span aria-hidden="true">{incorrect ? "✗" : "✓"}</span>{" "}
      <span className="sr-only">{incorrect ? "Incorrect example: " : "Correct example: "}</span>
      <em>{incorrect ? <s>{children}</s> : children}</em>
    </span>
  );
}

function ResultContrast({ past = false }: { past?: boolean }) {
  const tense = past ? "past" : "present";
  return (
    <ul>
      <li>
        The {tense} perfect simple often emphasises the result of an action:
        {past ? (
          <Example>
            She<strong>’d written</strong> an article for the school newspaper.
          </Example>
        ) : (
          <Example>
            She<strong>’s written</strong> an article for the school newspaper.
          </Example>
        )}
        <span className="d1-watch-explanation">
          {past ? "(= She’d finished it.)" : "(= She’s finished it.)"}
        </span>
      </li>
      <li>
        The {tense} perfect continuous often emphasises the action, and the time spent on the
        action, rather than the result:
        {past ? (
          <Example>
            She<strong>’d been writing</strong> an article for the newspaper.
          </Example>
        ) : (
          <Example>
            She<strong>’s been writing</strong> an article for the school newspaper.
          </Example>
        )}
        <span className="d1-watch-explanation">
          {past
            ? "(= She’d started, but she hadn’t finished it.)"
            : "(= She’s started, but she hasn’t finished it yet.)"}
        </span>
      </li>
    </ul>
  );
}

const warnings = {
  "d1-u1-present-simple": (
    <p>
      The verbs <em>be</em> and <em>have</em> have irregular present forms.
    </p>
  ),
  "d1-u1-stative": (
    <>
      <p>
        Some of these verbs (such as <em>be</em>, <em>have</em> and <em>think</em>) are used in
        continuous tenses when they describe actions.
      </p>
      <Example>
        What <strong>do</strong> you <strong>think</strong> about his new song?
      </Example>
      <Example>
        <strong>I’m thinking</strong> about last night’s match.
      </Example>
    </>
  ),
  "d1-u2-past-simple": <p>Some verbs have irregular past simple forms.</p>,
  "d1-u2-past-continuous": (
    <ul>
      <li>
        When one action in the past happens in the middle of another, we use the past simple and the
        past continuous together.
        <Example>
          The phone <strong>rang</strong> while I <strong>was watching</strong> a DVD.
        </Example>
      </li>
      <li>
        We do not use the past continuous for regular or repeated actions in the past.
        <Example incorrect>
          Last year, I <strong>was going</strong> to the cinema every weekend.
        </Example>
      </li>
    </ul>
  ),
  "d1-u4-pp-simple": (
    <ul>
      <li>
        We don’t use the present perfect simple when we want to say <strong>when</strong> something
        happened in the past. We use the past simple.
        <Example>
          I <strong>did</strong> my homework <strong>last night</strong>.
        </Example>
      </li>
      <li>
        We don’t use the past simple when we want to show that something happened{" "}
        <strong>before now</strong> or is <strong>still important now</strong>. We use the present
        perfect simple.
        <Example>
          <strong>I’ve finished!</strong> Can I go home now?
        </Example>
      </li>
      <li>Some verbs have irregular past participle forms.</li>
    </ul>
  ),
  "d1-u4-pp-continuous": <ResultContrast />,
  "d1-u5-past-perf-simple": (
    <ul>
      <li>
        Whether we use the past simple or the past perfect simple can change the meaning of a
        sentence.
        <Example>
          The lesson <strong>started</strong> when I arrived.
        </Example>
        <span className="d1-watch-explanation">(= I arrived and then the lesson started.)</span>
        <Example>
          The lesson <strong>had started</strong> when I arrived.
        </Example>
        <span className="d1-watch-explanation">(= The lesson started and then I arrived.)</span>
      </li>
      <li>Some verbs have irregular past participle forms.</li>
    </ul>
  ),
  "d1-u5-past-perf-continuous": <ResultContrast past />,
  "d1-u7-arrangements": (
    <ul>
      <li>
        Things we want to do in the future but have not arranged are called ‘intentions’. We do not
        use the present continuous for intentions. We use <em>be going to</em> instead.
        <Example incorrect>
          <strong>I’m becoming</strong> an explorer when I grow up.
        </Example>
      </li>
      <li>
        We do not use the present continuous for predictions. We use <em>will</em> or{" "}
        <em>be going to</em> instead.
        <Example incorrect>
          Do you think you<strong>’re enjoying</strong> your trip to Berlin next week?
        </Example>
      </li>
    </ul>
  ),
  "d1-u7-will-going": (
    <ul>
      <li>
        With offers which are questions, we use <em>Shall</em> with <em>I</em> and <em>we</em>.
        <Example>
          <strong>Shall</strong> I drive you to the airport?
        </Example>
      </li>
      <li>
        We do not use <em>will</em> for arrangements.
        <Example incorrect>
          We<strong>’ll visit</strong> my grandma this weekend.
        </Example>
      </li>
    </ul>
  ),
  "d1-u8-in": (
    <>
      <p>
        With verbs of motion (<em>come, go, move, run, walk</em>, etc), we usually use <em>to</em>{" "}
        instead of <em>in</em>, <em>on</em> or <em>at</em>.
      </p>
      <Example>
        Was it hot when you went <strong>to</strong> Japan?
      </Example>
    </>
  ),
  "d1-u8-on": (
    <ul>
      <li>
        We say <em>in the morning/afternoon/evening</em>, but{" "}
        <em>on Monday morning/Wednesday evening/etc.</em>
        <Example>
          We’re flying to Washington <strong>in the morning / on Tuesday morning</strong>.
        </Example>
      </li>
      <li>
        We don’t use a preposition with{" "}
        <em>tomorrow, yesterday, tomorrow morning, yesterday evening</em>, etc.
        <Example>
          We’re flying to Washington <strong>tomorrow afternoon</strong>.
        </Example>
      </li>
    </ul>
  ),
  "d1-u8-at": (
    <>
      <p>
        Compare how we use <em>in</em> and <em>at</em> for places. We use <em>in</em> for larger
        areas that are all around us when we are there. We use <em>at</em> for smaller places and
        points on a journey.
      </p>
      <Example>
        We’re spending our next holiday <strong>in</strong> the countryside.
      </Example>
      <Example>
        Let’s meet <strong>at</strong> the train station.
      </Example>
    </>
  ),
  "d1-u10-use": (
    <ul>
      <li>
        When the verb in a passive sentence is a phrasal verb, don’t forget to include the particle.
        <span className="d1-watch-example">
          <em>
            They <strong>picked up</strong> the broken glass.
          </em>{" "}
          →{" "}
          <em>
            The broken glass was <strong>picked up</strong>.
          </em>
        </span>
      </li>
      <li>Some verbs have irregular past participle forms.</li>
    </ul>
  ),
  "d1-u13-countable": (
    <ul>
      <li>
        <em>Clothes</em> and <em>jeans</em> are plural and take a plural verb.
        <Example>Your clean clothes are on the bed.</Example>
        <Example>Your new jeans look great!</Example>
      </li>
      <li>
        Some nouns are uncountable with one meaning and countable with another.
        <Example>Get me some paper when you go to the shops. (= material for writing)</Example>
        <Example>Get me a paper when you go to the shops. (= a newspaper)</Example>
      </li>
    </ul>
  ),
  "d1-u14-uses": (
    <>
      <p>
        Whether we use <em>a</em> or <em>an</em> depends on the sound, not the spelling.
      </p>
      <ul>
        <li>
          <em>an honest person</em>
        </li>
        <li>
          <em>an hour</em>
        </li>
        <li>
          <em>a euro</em>
        </li>
        <li>
          <em>a uniform</em>
        </li>
      </ul>
    </>
  ),
  "d1-u16-forms": (
    <ul>
      <li>
        A possessive determiner comes before a noun; a possessive pronoun replaces the noun.
        <Example>
          This is <strong>my book</strong>. The book is <strong>mine</strong>.
        </Example>
      </li>
      <li>
        <em>Its</em> shows possession. <em>It’s</em> means <em>it is</em> or <em>it has</em>.
      </li>
    </ul>
  ),
  "d1-u17-clauses": (
    <ul>
      <li>
        Do not repeat the subject or object after a relative pronoun.
        <Example incorrect>
          The boy who <s>he</s> sits next to me is called Vladimir.
        </Example>
      </li>
      <li>
        Do not use <em>that</em> in non-defining clauses, which are separated by commas.
      </li>
    </ul>
  ),
  "d1-u19-modals": (
    <ul>
      <li>
        Use the bare infinitive after most modal verbs; <em>ought</em> is followed by <em>to</em>.
        <Example incorrect>
          You should <s>to see</s> a doctor.
        </Example>
      </li>
      <li>
        Use <em>be able to</em> when another tense is needed, and keep <em>be</em> after a modal in
        the passive: <em>The form should be signed.</em>
      </li>
    </ul>
  ),
  "d1-u20-modals": (
    <>
      <p>
        <em>Mustn’t</em> and <em>don’t have to</em> do not mean the same.
      </p>
      <Example>
        You <strong>mustn’t</strong> do that! (= Don’t do that!)
      </Example>
      <Example>
        You <strong>don’t have to</strong> do that. (= You can do that if you want to, but it isn’t
        necessary.)
      </Example>
    </>
  ),
  "d1-u23-questions": (
    <ul>
      <li>
        In passive questions, put the first auxiliary before the subject.
        <Example>Has Mr Jenkins been arrested?</Example>
      </li>
      <li>
        With <em>who</em> and <em>what</em>, use <em>do</em> when the question word is the object.
        <Example>Who did you tell?</Example>
      </li>
    </ul>
  ),
  "d1-u23-question-tags": (
    <p>
      With <em>Let’s</em>, use <em>shall we?</em> in the tag:{" "}
      <em>Let’s do the washing-up later, shall we?</em>
    </p>
  ),
  "d1-u23-indirect-questions": (
    <p>
      Keep statement word order after the opening phrase:{" "}
      <em>Could you tell me where the bank is?</em>
      <Example incorrect>
        Could you tell me where <s>is the bank</s>?
      </Example>
    </p>
  ),
  "d1-u32-forms": (
    <p>
      Use statement word order in reported questions: <Example>She asked where I lived.</Example>
      <Example incorrect>
        She asked where <s>did I live</s>.
      </Example>
    </p>
  ),
} satisfies Record<string, ReactNode>;

export function WatchOut({ chapter }: { chapter: string }) {
  if (!Object.hasOwn(warnings, chapter)) return null;
  return (
    <section className="d1-watch-out">
      <h3>Watch out!</h3>
      <div>{warnings[chapter as keyof typeof warnings]}</div>
    </section>
  );
}
