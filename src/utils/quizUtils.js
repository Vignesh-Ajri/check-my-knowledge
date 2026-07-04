/**
 * Shuffles an array in place using the Fisher-Yates algorithm.
 */
export function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

/**
 * Loads the topic data dynamically.
 */
export async function loadTopicData(technologyId, topicId) {
  try {
    // Dynamic import for Vite
    // Note: Vite will statically analyze this and create chunks for all JSON files in data directory
    const module = await import(`../data/${technologyId}/${topicId}.json`);
    return module.default;
  } catch (error) {
    console.error("Failed to load topic data:", error);
    return null;
  }
}

/**
 * Calculates the score based on the user's answers and the original questions.
 */
export function calculateScore(questions, userAnswers) {
  let correct = 0;
  let wrong = 0;
  
  questions.forEach(q => {
    if (userAnswers[q.id] === q.answer) {
      correct++;
    } else if (userAnswers[q.id] !== undefined) {
      wrong++;
    }
  });

  return { correct, wrong, total: questions.length };
}

/**
 * Determines the status of a specific question.
 * Returns: 'not-visited', 'visited', or 'answered'
 */
export function getQuestionStatus(questionId, visitedQuestions, userAnswers) {
  if (userAnswers[questionId] !== undefined) {
    return 'answered';
  }
  if (visitedQuestions.has(questionId)) {
    return 'visited';
  }
  return 'not-visited';
}
