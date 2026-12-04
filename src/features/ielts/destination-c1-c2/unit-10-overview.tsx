import { ReferenceLinks } from "./reference-links";
import "./course.css";

const communication = `allege (v) • ambiguous (adj) • assert (v) • blunt (adj) • boast (v, n) • clarification (n) • colloquial (adj) • comprehend (v) • confide (v) • confirm (v) • context (n) • contradict (v) • convey (v) • declare (v) • denounce (v) • disclose (v) • exaggerate (v) • flatter (v) • gist (n) • hint (v, n) • illegible (adj) • inkling (n) • insist (v) • jargon (n) • literal (adj) • mumble (v, n) • murmur (v, n) • petition (n) • placard (n) • quibble (v) • rant (v, n) • rave (v) • relevant (adj) • scribble (v, n) • slang (n, adj) • stumble (v, n) • stutter (v, n) • tip (n) • utter (v) • vague (adj)`;

const media = `anchor (v, n) • broadcast (v, n) • caption (n) • columnist (n) • correspondent (n) • coverage (n) • critic (n) • footnote (n) • ghostwriter (n) • handbook (n) • manifesto (n) • novelist (n) • pamphlet (n) • prerecorded (adj) • reviewer (n) • spine (n) • subtitles (n) • supplement (n) • tabloid (n, adj) • trailer (n)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "blurt out",
    content:
      "say something suddenly and without thinking about the effect it will have, usually because you are nervous or excited",
  },
  {
    term: "catch on",
    content: "understand; become popular or fashionable",
  },
  {
    term: "come out",
    content:
      "become available to buy or see; become easy to notice; become known; be spoken, heard, or understood in a particular way",
  },
  {
    term: "come out with",
    content: "say something suddenly, usually something that surprises or shocks people",
  },
  {
    term: "dry up",
    content: "stop talking because you have forgotten what you were going to say",
  },
  {
    term: "get across",
    content: "make people understand something",
  },
  {
    term: "get (a)round",
    content: "if news gets (a)round, a lot of people hear it",
  },
  {
    term: "get through (to)",
    content:
      "be connected to a place by telephone; make someone understand what you are trying to say",
  },
  {
    term: "let on",
    content: "talk about something that is intended to be a secret",
  },
  {
    term: "pass on",
    content: "give someone something, for example a message, that someone else has given you",
  },
  {
    term: "put across/over",
    content: "explain an idea, belief, etc in a way that is easy to understand",
  },
  {
    term: "set down",
    content:
      "write something on a piece of paper so that it will not be forgotten and can be looked at later; state officially how something should be done",
  },
  {
    term: "shout down",
    content: "make it difficult to hear what someone says by shouting while they are speaking",
  },
  {
    term: "speak out",
    content:
      "state your opinion firmly and publicly about something, especially in order to protest against or defend something",
  },
  {
    term: "talk over",
    content: "discuss a problem or a plan",
  },
  {
    term: "talk round",
    content:
      "succeed in persuading someone to agree to something; discuss something in a general way and without dealing with the most important issues",
  },
];

const collocations: TermRow[] = [
  {
    term: "answer",
    content:
      "answer to sb, give sb an answer, answer charges/criticisms, answer a need, answer sb's prayers, answer the description of, (have a lot to) answer for, in answer to",
  },
  {
    term: "argument",
    content:
      "have / get into an argument (with sb), win/lose an argument, argument about/over, argument for/against, without (an) argument",
  },
  {
    term: "ask",
    content:
      "ask yourself sth, ask sb a favour, ask a lot / too much (of sb), ask sb over/round, ask sb in, for the asking, asking for trouble/it/etc, if you ask me",
  },
  {
    term: "book",
    content:
      "read sb like a book, (do sth) by the book, book about/on, a closed book, an open book, in my book, in sb's good/bad books",
  },
  {
    term: "discussion",
    content:
      "(have a) discussion about/on, (have a) discussion with, discussion of, in discussion with, under discussion, heated discussion, discussion group",
  },
  {
    term: "letter",
    content:
      "(get/receive) a letter from, send/write sb a letter, letter of, follow/obey sth to the letter, the letter of the law, letter bomb, letterbox",
  },
  {
    term: "notice",
    content:
      "bring sth to sb's notice, come to sb's notice (that), escape sb's notice, take notice (of), at short / a moment's / a few hours' notice, until further notice",
  },
  {
    term: "paper",
    content:
      "piece/sheet of paper, (present/write/etc) a paper on, (put sth) on paper, paper over (the cracks), not worth the paper it's written/printed on, paper round, paper qualifications, paperwork",
  },
  {
    term: "pen",
    content: "put pen to paper, the pen is mightier than the sword, pen-pusher, pen friend/pal",
  },
  {
    term: "print",
    content: "print on, print in, in print, out of print",
  },
  {
    term: "read",
    content:
      "read sb's mind, read sb like a book, read between the lines, read sb's lips, take sth as read, a good/depressing/etc read",
  },
  {
    term: "record",
    content:
      "keep/maintain/compile a record (of), set/put the record straight, on record, on the record, off the record",
  },
  {
    term: "say",
    content:
      "have your say, (have) the final say, go without saying (that), say the word, can't say fairer than that, say your piece, a horrible/stupid/strange/etc thing to say",
  },
  {
    term: "speak",
    content:
      "speak well/highly/badly/ill of, speak for yourself, speak your mind, speak out of turn, not sth to speak of, so to speak",
  },
  {
    term: "speaking",
    content: "broadly/generally speaking, on speaking terms, speaking of, speaking as",
  },
  {
    term: "talk",
    content:
      "talk sb into / out of (doing), talk your way into / out of (doing), talk sense into, talk the same language as, have a talk (with), be all/just talk, the talk of, talk is cheap",
  },
  {
    term: "tell",
    content:
      "tell the truth / a lie, tell yourself (that), tell the difference (between), tell the time, tell it like it is, there's no telling, you're telling me, that would be telling",
  },
  {
    term: "understanding",
    content:
      "come to / reach an understanding, have an understanding (with sb), an understanding of, on the understanding (that)",
  },
  {
    term: "word",
    content:
      "put in a (good) word for sb, (have) a word with sb (about), spread the word, put words in sb's mouth, give/say the word, from the word go, word of mouth, in other words",
  },
  {
    term: "write",
    content:
      "write for a magazine/etc, have sth / be written all over your face, nothing to write home about, writer's block",
  },
];

const idioms: TermRow[] = [
  {
    term: "big mouth",
    content: "used as a criticism of someone when they say things they should not",
  },
  {
    term: "come clean (about sth)",
    content: "tell the truth about something that you have kept secret",
  },
  {
    term: "get/catch sb's drift",
    content: "understand the basic meaning",
  },
  {
    term: "get sth off your chest",
    content:
      "talk to someone about something that has been worrying you, so that you feel better about it",
  },
  {
    term: "get the wrong end of the stick",
    content: "understand something completely wrongly",
  },
  {
    term: "give sb your word",
    content: "promise to do something",
  },
  {
    term: "(hear sth) on/through the grapevine",
    content:
      "the way in which information spreads quickly from one person to another through conversation",
  },
  {
    term: "keep sb posted",
    content:
      "regularly give someone information about something they are interested in, for example how a situation is changing or developing",
  },
  {
    term: "keep sth under your hat",
    content: "keep something secret",
  },
  {
    term: "lay/put your cards on the table",
    content: "tell people exactly what you are thinking or what you are intending to do",
  },
  {
    term: "speak volumes",
    content: "provide a lot of information, especially in an indirect way",
  },
  {
    term: "tell tales",
    content:
      "tell someone in authority about bad things that someone else has done, because you want them to be punished",
  },
];

const wordFormation: TermRow[] = [
  { term: "declare", content: "declaration, (un)declared" },
  {
    term: "edit",
    content: "edition, editor, editorship, (un)edited, editorial(ly)",
  },
  { term: "exclaim", content: "exclamation, exclamatory" },
  {
    term: "express",
    content:
      "expression, expressiveness, expressionism, expressionist, expressive(ly), expressionless(ly), expressly",
  },
  { term: "hear", content: "overhear, hearing, hearsay" },
  { term: "imply", content: "implicate, implication, implicit(ly)" },
  { term: "insist", content: "insistence, insistent" },
  {
    term: "mean",
    content: "meaning, meaninglessness, meaningless, meaningful(ly)",
  },
  { term: "phrase", content: "rephrase, paraphrase, phrasing, phraseology" },
  {
    term: "print",
    content: "reprint, printing, printer, printout, imprint, printed, (un)printable",
  },
  {
    term: "public",
    content: "publicise, publicity, publication, publicist, publicly",
  },
  { term: "say", content: "gainsay, saying, unsaid" },
  {
    term: "speak",
    content:
      "spoke, speech, speaker, spokesman/men/woman/women/person/people, outspokenness, (un)spoken, speechless, unspeakable, unspeakably, outspoken(ly)",
  },
  {
    term: "state",
    content:
      "restate, overstate, understate, statement, understatement, overstatement, understated, overstated",
  },
  {
    term: "suggest",
    content: "suggestion, suggestibility, suggested, suggestive(ly), suggestible",
  },
  { term: "talk", content: "talker, talkie, talkback, talkative" },
  {
    term: "type",
    content:
      "typeset, typecast, typify, typist, typewriter, typeface, typesetting, typesetter, typescript, typewritten, typical(ly)",
  },
  {
    term: "word",
    content: "reword, (re)wording, wordplay, wordy, (re)worded, wordless(ly)",
  },
  {
    term: "write",
    content: "rewrite, (re)wrote, (re)written, writing(s), writer, unwritten",
  },
];

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="c1-rule">
      <h3>{title}</h3>
      <div className="c1-vocab-body">{children}</div>
    </section>
  );
}

function VocabularyTable({ terms }: { terms: string }) {
  const words = terms.split(" • ").map((entry) => {
    const match = entry.match(/^(.*) \((.*)\)$/);
    return { word: match?.[1] ?? entry, partOfSpeech: match?.[2] ?? "" };
  });
  const columnSize = Math.ceil(words.length / 2);
  const rows = Array.from({ length: columnSize }, (_, index) => [
    words[index],
    words[index + columnSize],
  ]);

  return (
    <div className="c1-table-scroll">
      <table className="c1-vocabulary-table">
        <thead className="sr-only">
          <tr>
            <th scope="col">Word</th>
            <th scope="col">Part of speech</th>
            <th scope="col">Word</th>
            <th scope="col">Part of speech</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([left, right]) => (
            <tr key={left.word}>
              <td>{left.word}</td>
              <td className="c1-part-of-speech">({left.partOfSpeech})</td>
              {right ? (
                <>
                  <td>{right.word}</td>
                  <td className="c1-part-of-speech">({right.partOfSpeech})</td>
                </>
              ) : (
                <td colSpan={2} />
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TermTable({ rows, caption }: { rows: TermRow[]; caption: string }) {
  const columnSize = Math.ceil(rows.length / 2);
  const pairedRows = Array.from({ length: columnSize }, (_, index) => [
    rows[index],
    rows[index + columnSize],
  ]);

  return (
    <div className="c1-table-scroll">
      <table className="c1-detail-table">
        <caption className="sr-only">{caption}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Term</th>
            <th scope="col">Information</th>
            <th scope="col">Term</th>
            <th scope="col">Information</th>
          </tr>
        </thead>
        <tbody>
          {pairedRows.map(([left, right]) => (
            <tr key={left.term}>
              <th scope="row">{left.term}</th>
              <td>{left.content}</td>
              {right ? (
                <>
                  <th scope="row">{right.term}</th>
                  <td>{right.content}</td>
                </>
              ) : (
                <td colSpan={2} />
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Unit10Overview() {
  return (
    <article id="c1-u10-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Communication">
        <VocabularyTable terms={communication} />
      </Card>
      <Card title="Topic vocabulary: The media">
        <VocabularyTable terms={media} />
      </Card>
      <Card title="Phrasal verbs">
        <TermTable rows={phrasal} caption="Phrasal verbs and definitions" />
      </Card>
      <Card title="Phrases, patterns and collocations">
        <TermTable rows={collocations} caption="Phrases, patterns and collocations" />
      </Card>
      <Card title="Idioms">
        <TermTable rows={idioms} caption="Idioms and definitions" />
      </Card>
      <Card title="Word formation">
        <TermTable rows={wordFormation} caption="Word formation families" />
      </Card>
    </article>
  );
}
