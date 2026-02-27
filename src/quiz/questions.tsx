import React from "react";
import Result from "./result";
import Options from "./options";
const allQuestions = [
  {
    id: 1,
    questionText: "What is the capital of France?",
    answerOptions: [
      { answerText: "New York", isCorrect: false },
      { answerText: "London", isCorrect: false },
      { answerText: "Paris", isCorrect: true },
      { answerText: "Dublin", isCorrect: false },
    ],
  },
  {
    id: 2,
    questionText: "Who is CEO of Tesla?",
    answerOptions: [
      { answerText: "Jeff Bezos", isCorrect: false },
      { answerText: "Bill Gates", isCorrect: false },
      { answerText: "Elon Musk", isCorrect: true },
      { answerText: "Steve Jobs", isCorrect: false },
    ],
  },
  {
    id: 3,
    questionText: "The iPhone was created by which company?",
    answerOptions: [
      { answerText: "Apple", isCorrect: true },
      { answerText: "Microsoft", isCorrect: false },
      { answerText: "Google", isCorrect: false },
      { answerText: "Samsung", isCorrect: false },
    ],
  },
  {
    id: 4,
    questionText: "Which one is programming language?",
    answerOptions: [
      { answerText: "JavaScript", isCorrect: true },
      { answerText: "HTML", isCorrect: false },
      { answerText: "CSS", isCorrect: false },
      { answerText: "iPhone", isCorrect: false },
    ],
  },
  {
    id: 5,
    questionText: "Which company developed the Windows operating system?",
    answerOptions: [
      { answerText: "Apple", isCorrect: false },
      { answerText: "Microsoft", isCorrect: true },
      { answerText: "Google", isCorrect: false },
      { answerText: "Samsung", isCorrect: false },
    ],
  },
];
const Questions = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<number, string>
  >({});

  const [showResult, setShowResult] = React.useState<number | null>(null);
  const [userResult, setUserResult] = React.useState<
    | {
        questionIndex: number;
        answerText: string;
        isCorrect: boolean;
      }
    | null
    | undefined
  >(null);

  const handleSelectAnswer = (answerText: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: answerText,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // console.log(selectedAnswers);

  const handleSubmit = () => {
    // first i need to compare or to get what user selected and what is correct answers then assing to variables

    let score = 0;
    let userAnswerWithIsCorrect = null;
    let questionIndex;
    let newVar;
    let userResultArray: {
      questionIndex: number;
      answerText: string;
      isCorrect: boolean;
    }[] = [];
    allQuestions.map((question, index) => {
      questionIndex = index;
      const userAnswers = selectedAnswers[index];
      const correctAnswers = question.answerOptions.find(
        (opt) => opt.isCorrect
      );

      // get user answers and correct answers and compare them
      userAnswerWithIsCorrect = question.answerOptions.find(
        (opt) => opt.answerText === userAnswers
      );
      newVar = {
        questionIndex: questionIndex,
        answerText: userAnswerWithIsCorrect?.answerText || "",
        isCorrect: userAnswerWithIsCorrect?.isCorrect || false,
      };
      userResultArray.push(newVar);

      if (userAnswers === correctAnswers?.answerText) {
        score++;
      }
    });
    setShowResult(score);
    setUserResult({ userResultArray } as unknown as {
      questionIndex: number;
      answerText: string;
      isCorrect: boolean;
    });
  };

  if (showResult) {
    console.log(userResult);
    return (
      <Result
        score={showResult}
        total={allQuestions.length}
        userResult={userResult}
      />
    );
  }
  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div>
        <h2 className="font-bold text-xl text-center">
          Please answer all questions
        </h2>
      </div>
      <div className="p-3 rounded-lg w-full max-w-2xl">
        {/* question title */}
        <div className="flex items-center justify-center gap-x-3">
          <div className="bg-blue-400 w-7 h-7 rounded-md text-white">
            <p className="font-medium text-lg text-center">
              {currentQuestionIndex + 1}
            </p>
          </div>
          <p className="font-medium text-lg text-center">
            {allQuestions[currentQuestionIndex].questionText}
          </p>
        </div>

        {/* answer options */}
        <div className="mt-5 flex flex-col space-y-3">
          {allQuestions[currentQuestionIndex].answerOptions.map((option) => (
            <Options
              option={option}
              selectedAnswers={selectedAnswers}
              currentQuestionIndex={currentQuestionIndex}
              handleSelectAnswer={handleSelectAnswer}
            />
            // <button
            //   key={option.answerText}
            //   className={`text-black p-3 w-full rounded-lg shadow-md cursor-pointer text-start ${
            //     selectedAnswers[currentQuestionIndex] === option.answerText
            //       ? "bg-gray-50 border border-solid border-blue-500"
            //       : "bg-gray-200 hover:bg-gray-100 "
            //   }`}
            //   onClick={() => handleSelectAnswer(option.answerText)}
            // >
            //   {option.answerText}
            // </button>
          ))}
        </div>
      </div>
      {/* buttons */}
      <div className="flex items-center justify-center space-x-3">
        <button
          className={`bg-blue-500 text-white px-5 py-2 rounded-lg shadow-md  ${
            currentQuestionIndex === 0
              ? "opacity-50 cursor-not-allowed"
              : "cursor-pointer"
          }`}
          onClick={handlePrevious}
        >
          Previous
        </button>
        <button
          className={`bg-blue-500 text-white px-5 py-2 rounded-lg shadow-md ${
            selectedAnswers[currentQuestionIndex] === null ||
            selectedAnswers[currentQuestionIndex] === undefined
              ? "opacity-50 cursor-not-allowed"
              : "cursor-pointer"
          }`}
          onClick={
            selectedAnswers[currentQuestionIndex] === null ||
            selectedAnswers[currentQuestionIndex] === undefined
              ? undefined
              : currentQuestionIndex === allQuestions.length - 1
              ? handleSubmit
              : handleNext
          }
        >
          {currentQuestionIndex === allQuestions.length - 1 ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default Questions;
