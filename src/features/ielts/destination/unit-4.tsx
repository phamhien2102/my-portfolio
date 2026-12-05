"use client";

import { WatchOut } from "./watch-out";
import { HelpfulHints } from "./helpful-hints";
import { WorkbookPractice } from "./workbook-practice";

/** Unit 4 — present perfect simple & continuous (book Overview + Practice A–F). */
export function Unit4Chapters() {
  return (
    <>
      <section id="d1-u4-pp-simple" className="chapter d1-chapter d1-grammar-chapter">
        <h1>Present perfect simple</h1>
        <p>
          <em>have / has</em> + past participle. Negatives: <em>haven&apos;t / hasn&apos;t</em>. Questions:{" "}
          <em>Have / Has</em> + subject + participle?
        </p>
        <table className="d1-grammar-table">
          <caption>Uses</caption>
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Situations that started in the past and are still true</th>
              <td>
                Mrs Jenkins <em>has been</em> the head teacher for three years.
              </td>
            </tr>
            <tr>
              <th scope="row">Completed actions at a time in the past which is not mentioned</th>
              <td>
                I&apos;ve already <em>read</em> that book.
              </td>
            </tr>
            <tr>
              <th scope="row">Completed actions where the important thing is the result now</th>
              <td>
                They&apos;ve all <em>done</em> their homework.
              </td>
            </tr>
          </tbody>
        </table>
        <HelpfulHints chapter="d1-u4-pp-simple" />
        <WatchOut chapter="d1-u4-pp-simple" />
      </section>

      <section id="d1-u4-pp-continuous" className="chapter d1-chapter d1-grammar-chapter">
        <h1>Present perfect continuous</h1>
        <p>
          <em>have / has been</em> + -ing. Actions continuing up to now or just before now, often with{" "}
          <em>for / since / just</em>.
        </p>
        <table className="d1-grammar-table">
          <caption>Uses</caption>
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Actions continuing up to now or just before now</th>
              <td>
                We&apos;ve <em>been doing</em> grammar exercises for over an hour. Can we have a break
                now?
              </td>
            </tr>
            <tr>
              <th scope="row">Recent activity with a present result</th>
              <td>
                They&apos;re having a break now because they&apos;ve <em>been working</em> so hard.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          The present perfect simple often emphasises the result:{" "}
          <em>She&apos;s written an article for the school newspaper.</em> (= She&apos;s finished it.) The
          present perfect continuous often emphasises the action and time spent on it:{" "}
          <em>She&apos;s been writing an article for the school newspaper.</em> (= She&apos;s started, but
          she hasn&apos;t finished it yet.)
        </p>
        <HelpfulHints chapter="d1-u4-pp-continuous" />
        <WatchOut chapter="d1-u4-pp-continuous" />
      </section>

      <section id="d1-u4-practice" className="chapter d1-chapter d1-practice-chapter">
        <h1>Unit 4 · Practice</h1>
        <WorkbookPractice unit={4} letters="ABCDEF" />
      </section>
    </>
  );
}
