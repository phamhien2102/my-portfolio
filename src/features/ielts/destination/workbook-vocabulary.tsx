const units = {
  3: {
    words:
      "beat · board game · captain · challenge · champion · cheat · classical music · club · coach · competition · concert · defeat · entertaining · folk music · group · gym · have fun · interest · member · opponent · organise · pleasure · referee · rhythm · risk · score · support · team · train · video game",
    verbs: [
      ["carry on", "continue"],
      ["eat out", "eat at a restaurant"],
      ["give up", "stop a regular activity"],
      ["join in", "take part"],
      ["send off", "make a player leave a match"],
      ["take up", "start a hobby or sport"],
      ["turn down", "make something quieter"],
      ["turn up", "make something louder"],
    ],
    phrases:
      "for a long time · for fun · in the middle of · in time for · on CD/DVD/video · on stage",
    formation:
      "act → action, active, actor · athlete → athletic, athletics · child → children, childhood · collect → collection, collector · entertain → entertainment · hero → heroic, heroine · music → musical, musician · play → player, playful · sail → sailing, sailor · sing → sang, sung, song, singer, singing",
    patterns:
      "bored with · crazy about · good at · interested in · keen on · popular with · feel like · listen to · take part in · a book by someone about something · a fan of · a game against",
  },
  6: {
    words:
      "achieve · brain · clever · concentrate · consider · course · degree · experience · expert · fail · guess · hesitate · instruction · make progress · make sure · mark · mental · pass · qualification · remind · report · revise · search · skill · smart · subject · take an exam · talented · term · wonder",
    verbs: [
      ["cross out", "draw a line through something written"],
      ["look up", "search for information"],
      ["point out", "draw attention to something"],
      ["read out", "read something aloud"],
      ["rip up", "tear something into pieces"],
      ["rub out", "erase something"],
      ["turn over", "turn something to the other side"],
      ["write down", "record something in writing"],
    ],
    phrases: "by heart · for instance · in conclusion · in fact · in favour of · in general",
    formation:
      "begin → began, begun, beginner, beginning · brave → bravery · correct → correction, incorrect · divide → division · educate → education · instruct → instruction, instructor · memory → memorise, memorial · refer → reference · silent → silence, silently · simple → simplify, simplicity",
    patterns:
      "capable of · talented at · cheat at/in · confuse something with · continue with · cope with · help someone with · know about · learn about · succeed in · an opinion about/of · a question about",
  },
  9: {
    words:
      "abroad · accommodation · book · break · cancel · catch · coach · convenient · crash · crowded · cruise · delay · destination · ferry · flight · foreign · harbour · journey · luggage · nearby · pack · passport · platform · public transport · reach · resort · souvenir · traffic · trip · vehicle",
    verbs: [
      ["get in / into", "enter a car"],
      ["get off", "leave a bus, train, or other public transport"],
      ["get on / onto", "enter a bus, train, or other public transport"],
      ["get out of", "leave a car, room, or building"],
      ["go away", "leave a place or person"],
      ["go back to", "return to a place"],
      ["set off", "start a journey"],
      ["take off", "leave the ground"],
    ],
    phrases: "by air/sea/bus/car · on board · on foot · on holiday · on schedule · on the coast",
    formation:
      "attract → attractive, attraction · back → backwards · choose → chose, chosen, choice · comfort → comfortable, uncomfortable · depart → departure · direct → direction · drive → drove, driven, driver · fly → flew, flown, flight · travel → traveller · visit → visitor",
    patterns:
      "close to · famous for · far from · late for · suitable for · arrive at/in · ask about · ask for · look at · prepare for · provide someone with · wait for",
  },
};

export function WorkbookVocabulary({ unit }: { unit: keyof typeof units }) {
  const { words, verbs, phrases, formation, patterns } = units[unit];
  return (
    <>
      <h2>Topic vocabulary</h2>
      <p>{words}</p>
      <h2>Phrasal verbs</h2>
      <table className="d1-grammar-table" aria-label="Phrasal verbs">
        <thead>
          <tr>
            <th scope="col">Verb</th>
            <th scope="col">Meaning</th>
          </tr>
        </thead>
        <tbody>
          {verbs.map(([verb, meaning]) => (
            <tr key={verb}>
              <th scope="row">{verb}</th>
              <td>{meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Prepositional phrases</h2>
      <p>{phrases}</p>
      <h2>Word formation</h2>
      <p>{formation}</p>
      <h2>Word patterns</h2>
      <p>{patterns}</p>
    </>
  );
}
