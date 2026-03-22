import { neon } from "@neondatabase/serverless";
import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "@/db/schema";

const sql = neon(process.env.DATABASE_URL);

const db = drizzle(sql, { schema });

const main = async () => {
  try {
    console.log("Seeding database");

    // Delete all existing data
    await Promise.all([
      db.delete(schema.userProgress),
      db.delete(schema.challenges),
      db.delete(schema.units),
      db.delete(schema.lessons),
      db.delete(schema.courses),
      db.delete(schema.challengeOptions),
      db.delete(schema.userSubscription),
    ]);

    // Insert single Spanish course
    const [course] = await db
      .insert(schema.courses)
      .values([{ title: "Espanhol", imageSrc: "/es.svg" }])
      .returning();

    // Insert units for Spanish
    const units = await db
      .insert(schema.units)
      .values([
        {
          courseId: course.id,
          title: "Unidade 1 · Básico",
          description: "Aprenda artigos e substantivos básicos em espanhol.",
          order: 1,
        },
        {
          courseId: course.id,
          title: "Unidade 2 · Verbos",
          description: "Pratique verbos essenciais do dia a dia.",
          order: 2,
        },
        {
          courseId: course.id,
          title: "Unidade 3 · Contrações",
          description: "Use contrações como \"al\" e \"del\" em frases.",
          order: 3,
        },
      ])
      .returning();

    // Lessons for Unidade 1
    const [unit1, unit2, unit3] = units;

    const unit1Lessons = await db
      .insert(schema.lessons)
      .values([
        { unitId: unit1.id, title: "Artigos definidos", order: 1 },
        { unitId: unit1.id, title: "Artigos indefinidos", order: 2 },
        { unitId: unit1.id, title: "Pessoas e família", order: 3 },
      ])
      .returning();

    const unit2Lessons = await db
      .insert(schema.lessons)
      .values([
        { unitId: unit2.id, title: "Ser e estar", order: 1 },
        { unitId: unit2.id, title: "Comer e beber", order: 2 },
      ])
      .returning();

    const unit3Lessons = await db
      .insert(schema.lessons)
      .values([
        { unitId: unit3.id, title: "Contração \"al\"", order: 1 },
        { unitId: unit3.id, title: "Contração \"del\"", order: 2 },
      ])
      .returning();

    // Challenges for Unidade 1 · Artigos definidos
    const [artigosDefinidos] = unit1Lessons;
    let challenges = await db
      .insert(schema.challenges)
      .values([
        {
          lessonId: artigosDefinidos.id,
          type: "SELECT",
          question: 'Qual destas opções significa "o homem"?',
          order: 1,
        },
        {
          lessonId: artigosDefinidos.id,
          type: "SELECT",
          question: 'Qual destas opções significa "a mulher"?',
          order: 2,
        },
        {
          lessonId: artigosDefinidos.id,
          type: "ASSIST",
          question: '"o menino"',
          order: 3,
        },
        {
          lessonId: artigosDefinidos.id,
          type: "ASSIST",
          question: '"a menina"',
          order: 4,
        },
      ])
      .returning();

    for (const challenge of challenges) {
      if (challenge.order === 1) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "el hombre",
            imageSrc: null,
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "la mujer",
            imageSrc: null,
            audioSrc: "/es_woman.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el chico",
            imageSrc: null,
            audioSrc: "/es_boy.mp3",
          },
        ]);
      }

      if (challenge.order === 2) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "la mujer",
            imageSrc: null,
            audioSrc: "/es_woman.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el hombre",
            imageSrc: null,
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el chico",
            imageSrc: null,
            audioSrc: "/es_boy.mp3",
          },
        ]);
      }

      if (challenge.order === 3) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "el chico",
            imageSrc: null,
            audioSrc: "/es_boy.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el hombre",
            imageSrc: null,
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "la mujer",
            imageSrc: null,
            audioSrc: "/es_woman.mp3",
          },
        ]);
      }

      if (challenge.order === 4) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "la niña",
            imageSrc: null,
            audioSrc: "/es_girl.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el chico",
            imageSrc: null,
            audioSrc: "/es_boy.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "la mujer",
            imageSrc: null,
            audioSrc: "/es_woman.mp3",
          },
        ]);
      }
    }

    // Challenges for Unidade 1 · Artigos indefinidos
    const [, artigosIndefinidos] = unit1Lessons;
    challenges = await db
      .insert(schema.challenges)
      .values([
        {
          lessonId: artigosIndefinidos.id,
          type: "SELECT",
          question: 'Qual destas opções significa "um homem"?',
          order: 1,
        },
        {
          lessonId: artigosIndefinidos.id,
          type: "SELECT",
          question: 'Qual destas opções significa "uma mulher"?',
          order: 2,
        },
        {
          lessonId: artigosIndefinidos.id,
          type: "ASSIST",
          question: '"um menino"',
          order: 3,
        },
        {
          lessonId: artigosIndefinidos.id,
          type: "ASSIST",
          question: '"uma menina"',
          order: 4,
        },
      ])
      .returning();

    for (const challenge of challenges) {
      if (challenge.order === 1) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "un hombre",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el hombre",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "una mujer",
            imageSrc: "/woman.svg",
            audioSrc: "/es_woman.mp3",
          },
        ]);
      }

      if (challenge.order === 2) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "una mujer",
            imageSrc: "/woman.svg",
            audioSrc: "/es_woman.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "la mujer",
            imageSrc: "/woman.svg",
            audioSrc: "/es_woman.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "un hombre",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
        ]);
      }

      if (challenge.order === 3) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "un chico",
            imageSrc: "/boy.svg",
            audioSrc: "/es_boy.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el chico",
            imageSrc: "/boy.svg",
            audioSrc: "/es_boy.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "una niña",
            imageSrc: "/girl.svg",
            audioSrc: "/es_girl.mp3",
          },
        ]);
      }

      if (challenge.order === 4) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "una niña",
            imageSrc: "/girl.svg",
            audioSrc: "/es_girl.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "la niña",
            imageSrc: "/girl.svg",
            audioSrc: "/es_girl.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "un chico",
            imageSrc: "/boy.svg",
            audioSrc: "/es_boy.mp3",
          },
        ]);
      }
    }

    // Challenges for Unidade 1 · Pessoas e família
    const [, , pessoasFamilia] = unit1Lessons;
    challenges = await db
      .insert(schema.challenges)
      .values([
        {
          lessonId: pessoasFamilia.id,
          type: "SELECT",
          question: 'Qual destas opções significa "a mãe"?',
          order: 1,
        },
        {
          lessonId: pessoasFamilia.id,
          type: "SELECT",
          question: 'Qual destas opções significa "o pai"?',
          order: 2,
        },
        {
          lessonId: pessoasFamilia.id,
          type: "SELECT",
          question: 'Qual destas opções significa "os pais"?',
          order: 3,
        },
      ])
      .returning();

    for (const challenge of challenges) {
      if (challenge.order === 1) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "la madre",
            imageSrc: "/woman.svg",
            audioSrc: "/es_woman.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el padre",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "los padres",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
        ]);
      }

      if (challenge.order === 2) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "el padre",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "la madre",
            imageSrc: "/woman.svg",
            audioSrc: "/es_woman.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "los padres",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
        ]);
      }

      if (challenge.order === 3) {
        await db.insert(schema.challengeOptions).values([
          {
            challengeId: challenge.id,
            correct: true,
            text: "los padres",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "el padre",
            imageSrc: "/man.svg",
            audioSrc: "/es_man.mp3",
          },
          {
            challengeId: challenge.id,
            correct: false,
            text: "la madre",
            imageSrc: "/woman.svg",
            audioSrc: "/es_woman.mp3",
          },
        ]);
      }
    }

    // For unidades 2 e 3, você pode seguir o mesmo padrão acima
    // adicionando mais lições e desafios focados em verbos e contrações.
    console.log("Database seeded successfully");
  } catch (error) {
    console.error(error);
    throw new Error("Failed to seed database");
  }
};

void main();
