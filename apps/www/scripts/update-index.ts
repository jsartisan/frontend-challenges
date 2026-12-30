import path from "path";
import fs from "fs-extra";

import type { ChallengeList, Difficulty } from "~/entities/challenge/model/types";

import { insertInfoReadme } from "~/scripts/utils/readme";
import { SUPPORTED_LOCALES } from "~/shared/config/locale";
import { DIFFICULTY_RANK, CHALLENGES_ROOT } from "~/entities/challenge/model/constants";
import { getFileNameByLocale } from "~/shared/lib/i18n/getFileNameByLocale";
import { getAllChallengesTags, getChallengesByTag, getChallenges } from "~/entities/challenge/api";
import {
  getDifficultyPlainText,
  getDifficultyBadgeInverted,
  getBadge,
  getChallengeBadge,
} from "~/scripts/utils/readme";

/**
 * update the root readme
 *
 * @param quizzes
 */
async function updateIndexREADME(challenges: ChallengeList) {
  // update index README
  for (const locale of SUPPORTED_LOCALES) {
    const filepath = path.resolve(__dirname, "../../../", getFileNameByLocale("README", locale, "md"));

    let challengesREADME = "";
    let prev = "";

    // sort by difficulty
    const challengesByDifficulty = [...challenges].sort(
      (a, b) => DIFFICULTY_RANK.indexOf(a.difficulty) - DIFFICULTY_RANK.indexOf(b.difficulty),
    );

    for (const challenge of challengesByDifficulty) {
      if (prev !== challenge.info[locale]?.difficulty)
        challengesREADME += `${prev ? "<br><br>" : ""}${getDifficultyBadgeInverted(
          challenge.info[locale]?.difficulty as Difficulty,
          locale,
          challengesByDifficulty.filter((q) => q.info[locale]?.difficulty === challenge.info[locale]?.difficulty)
            .length,
        )}<br>`;

      challengesREADME += getChallengeBadge(challenge, locale);

      prev = challenge.info[locale]?.difficulty ?? "";
    }

    // by tags
    challengesREADME += "<br><details><summary>By Tags</summary><br><table><tbody>";
    const tags = getAllChallengesTags(challenges, locale);
    for (const tag of tags) {
      challengesREADME += `<tr><td>${getBadge("", `#${tag}`, "999")}</td><td>`;
      getChallengesByTag(challengesByDifficulty, locale, tag).forEach((quiz) => {
        challengesREADME += getChallengeBadge(quiz, locale);
      });
      challengesREADME += "</td></tr>";
    }
    challengesREADME +=
      "<tr><td><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</code></td><td></td></tr>";
    challengesREADME += "</tbody></table></details>";

    // by plain text
    prev = "";
    challengesREADME += "<br><details><summary>By Plain Text</summary><br>";
    for (const quiz of challengesByDifficulty) {
      if (prev !== quiz.difficulty)
        challengesREADME += `${prev ? "</ul>" : ""}<h3>${getDifficultyPlainText(
          quiz.difficulty,
          locale,
          challengesByDifficulty.filter((q) => q.difficulty === quiz.difficulty).length,
        )}</h3><ul>`;
      challengesREADME += `<li>${getChallengeBadge(quiz, locale, false, false)}</li>`;
      prev = quiz.difficulty;
    }
    challengesREADME += "</ul></details><br>";

    let readme = await fs.readFile(filepath, "utf-8");
    readme = readme.replace(
      /<!--challenges-start-->[\s\S]*<!--challenges-end-->/m,
      `<!--challenges-start-->\n${challengesREADME}\n<!--challenges-end-->`,
    );

    await fs.writeFile(filepath, readme, "utf-8");
  }
}

/**
 * update question readme
 *
 * @param quizzes
 */
async function updateQuestionsREADME(quizzes: ChallengeList) {
  // update each questions' readme
  for (const quiz of quizzes) {
    for (const locale of SUPPORTED_LOCALES) {
      await insertInfoReadme(
        path.join(CHALLENGES_ROOT, quiz.path, getFileNameByLocale("README", locale, "md")),
        quiz,
        locale,
        quizzes,
      );
    }
  }
}

export async function updateREADMEs(type?: "challenge" | "index") {
  const challenges = await getChallenges();

  challenges.sort((a, b) => a.no - b.no);

  if (type === "challenge") {
    return await updateQuestionsREADME(challenges);
  }

  if (type === "index") {
    return await updateIndexREADME(challenges);
  }

  await Promise.all([updateIndexREADME(challenges), updateQuestionsREADME(challenges)]);
}

updateREADMEs(process.argv.slice(2)[0] as any);
