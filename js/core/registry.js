/**
 * Registro central de matérias e atividades.
 * Mantém a estrutura desacoplada: o router nunca importa matérias diretamente.
 */
const subjectsMap = new Map();

export function registerSubjects(subjectList) {
  subjectsMap.clear();
  subjectList.forEach((subject) => {
    if (!subject.hidden) {
      subjectsMap.set(subject.id, subject);
    }
  });
}

export function getAllSubjects() {
  return Array.from(subjectsMap.values());
}

export function getSubject(subjectId) {
  return subjectsMap.get(subjectId) || null;
}

export function getActivity(subjectId, activityId) {
  const subject = getSubject(subjectId);
  if (!subject || !Array.isArray(subject.activities)) return null;
  return subject.activities.find((act) => act.id === activityId) || null;
}
