import { describe, expect, it } from "vitest";
import { BOSSES } from "../data/bosses.js";
import { CAMPAIGNS, MODULES, PROJECTS } from "../data/campaigns.js";
import { DEFAULT_XP_REWARDS, LEVELS, MASTERY_BONUS_XP } from "../data/config.js";
import { MISSIONS, WEEKS } from "../data/missions.js";
import { SKILLS, SKILL_TREES } from "../data/skills.js";
import {
  createDefaultState,
  parseAndValidateBackup,
  serializeBackup,
} from "../services/storage.js";
import {
  computeLevelInfo,
  computeMissionAvailability,
  computeSkillMastery,
  computeStreak,
  computeTotalXP,
  evaluateBossBattle,
  evaluateMissionOutcome,
} from "./progression.js";

describe("Integridade Curricular Open RAN Academy", () => {
  it("possui exatamente 24 semanas, 4 campanhas, 8 módulos, 3 projetos e 6 chefes", () => {
    expect(WEEKS).toHaveLength(24);
    expect(WEEKS.map((w) => w.week)).toEqual(
      Array.from({ length: 24 }, (_, i) => i + 1),
    );
    expect(CAMPAIGNS).toHaveLength(4);
    expect(MODULES).toHaveLength(8);
    expect(PROJECTS).toHaveLength(3);
    expect(BOSSES).toHaveLength(6);

    for (const w of WEEKS) {
      const weekMissions = MISSIONS.filter((m) => m.week === w.week);
      expect(weekMissions.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("remove Linux e inclui C++ como habilidade leve de apoio", () => {
    const skillNames = SKILLS.map((s) => s.name.toLowerCase());
    expect(skillNames.some((n) => n.includes("linux"))).toBe(false);

    const cppSkill = SKILLS.find((s) => s.id === "cpp");
    expect(cppSkill).toBeDefined();
    expect(cppSkill.isSupporting).toBe(true);
    expect(SKILL_TREES).toHaveLength(4);
    expect(SKILLS).toHaveLength(44);
  });

  it("permite atingir o Nível 10 (Open RAN Master) ao completar a jornada", () => {
    const fullState = createDefaultState();
    for (const m of MISSIONS) {
      fullState.missionStates[m.id] = { status: "mastered" };
    }
    for (const b of BOSSES) {
      fullState.bossStates[b.id] = { defeated: true };
    }
    const maxXp = computeTotalXP(fullState, MISSIONS, BOSSES);
    expect(maxXp).toBeGreaterThanOrEqual(LEVELS[9].xp);
  });
});

describe("Sistema de XP, Níveis e Idempotência", () => {
  it("calcula XP determinístico sem duplicação em re-submissões", () => {
    const state = createDefaultState();
    const m1 = MISSIONS[0];
    state.missionStates[m1.id] = { status: "approved" };
    const firstXp = computeTotalXP(state, MISSIONS, BOSSES);
    expect(firstXp).toBe(DEFAULT_XP_REWARDS[m1.xpCategory]);

    // Simula re-envio idêntico
    state.missionStates[m1.id] = { status: "approved", attempts: 2 };
    expect(computeTotalXP(state, MISSIONS, BOSSES)).toBe(firstXp);

    // Elevação a dominada adiciona exatamente MASTERY_BONUS_XP uma única vez
    state.missionStates[m1.id] = { status: "mastered", attempts: 3 };
    expect(computeTotalXP(state, MISSIONS, BOSSES)).toBe(
      firstXp + MASTERY_BONUS_XP,
    );
  });

  it("calcula progresso de níveis corretamente", () => {
    expect(computeLevelInfo(0, LEVELS).currentLevel.level).toBe(1);
    expect(computeLevelInfo(250, LEVELS).currentLevel.level).toBe(2);
    expect(computeLevelInfo(5000, LEVELS).currentLevel.level).toBe(10);
    expect(computeLevelInfo(5000, LEVELS).nextLevel).toBeNull();
  });
});

describe("Desbloqueio, Avaliação e Domínio de Habilidades", () => {
  it("mantém semanas futuras bloqueadas até cumprir pré-requisitos principais", () => {
    const availability = computeMissionAvailability(MISSIONS, {}, false);
    expect(availability["w01-m1"]).toBe("available");
    expect(availability["w01-m2"]).toBe("locked");
    expect(availability["w02-m1"]).toBe("locked");
  });

  it("diferencia Concluída, Aprovada e Dominada", () => {
    const mission = MISSIONS[0];
    const answersRight = Object.fromEntries(
      mission.assessment.quiz.map((q) => [q.id, q.correctIndex]),
    );

    const onlyChecked = evaluateMissionOutcome({
      mission,
      quizAnswers: {},
      reflectionText: "",
      evidenceUrl: "",
    });
    expect(onlyChecked.status).toBe("completed");
    expect(onlyChecked.wrongQuestions.length).toBeGreaterThan(0);

    const approved = evaluateMissionOutcome({
      mission,
      quizAnswers: answersRight,
      reflectionText: "Resumo curto com vinte e cinco caracteres.",
      evidenceUrl: "https://github.com/user/repo",
    });
    expect(["approved", "mastered"]).toContain(approved.status);

    const mastered = evaluateMissionOutcome({
      mission,
      quizAnswers: answersRight,
      reflectionText:
        "Explicação completa sobre 5G Standalone com UPF encaminhando dados e NSA ancorado em LTE.",
      evidenceUrl: "",
    });
    expect(mastered.status).toBe("mastered");
  });

  it("impede que apenas concluir sem aprovação domine uma habilidade", () => {
    const states = {};
    for (const m of MISSIONS.filter((item) => item.skillIds.includes("lte-arch"))) {
      states[m.id] = { status: "completed", quizScore: 0 };
    }
    const mastery = computeSkillMastery(SKILLS, MISSIONS, states, {});
    expect(mastery["lte-arch"].tier).toBe(1);
    expect(mastery["lte-arch"].tierLabel).toBe("Iniciada");
  });
});

describe("Chefes, Streak Não-Punitivo e Backup JSON", () => {
  it("gera missões de recuperação em falha no chefe e mantém XP existente", () => {
    const boss = BOSSES[0];
    const fail = evaluateBossBattle({
      boss,
      answers: {},
      checkedCriteria: [],
      evidenceText: "curto",
    });
    expect(fail.defeated).toBe(false);
    expect(fail.recoveryMissions.length).toBeGreaterThan(0);

    const answersOk = Object.fromEntries(
      boss.questions.map((q) => [q.id, q.correctIndex]),
    );
    const win = evaluateBossBattle({
      boss,
      answers: answersOk,
      checkedCriteria: boss.practicalChecklist.map((c) => c.id),
      evidenceText: "Resumo completo com calculadora TS 38.306 e tabela Split 7.2x.",
    });
    expect(win.defeated).toBe(true);
  });

  it("preserva streak através de dias de descanso planejados", () => {
    const log = {
      "2026-12-01": { date: "2026-12-01", minutes: 90, missionsCompleted: [] },
      "2026-12-02": { date: "2026-12-02", minutes: 0, isRestDay: true },
      "2026-12-03": { date: "2026-12-03", minutes: 60, missionsCompleted: [] },
    };
    const info = computeStreak(log, [], "2026-12-03");
    expect(info.currentStreak).toBe(2);
    expect(info.bestStreak).toBe(2);
  });

  it("exporta e importa backup JSON validado rejeitando payloads inválidos", () => {
    const state = createDefaultState();
    state.missionStates["w01-m1"] = { status: "mastered", quizScore: 100 };
    const json = serializeBackup(state);
    const okRes = parseAndValidateBackup(json);
    expect(okRes.ok).toBe(true);
    expect(okRes.state.missionStates["w01-m1"].status).toBe("mastered");

    const badRes = parseAndValidateBackup("{not-json");
    expect(badRes.ok).toBe(false);
    const emptyObjRes = parseAndValidateBackup('{"foo": 1}');
    expect(emptyObjRes.ok).toBe(false);
  });
});
