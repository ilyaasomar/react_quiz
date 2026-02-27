interface OptionsProps {
  option: {
    answerText: string;
    isCorrect: boolean;
  };
  selectedAnswers: Record<number, string>;
  currentQuestionIndex: number;
  handleSelectAnswer: (answerText: string) => void;
}
const Options = ({
  option,
  selectedAnswers,
  currentQuestionIndex,
  handleSelectAnswer,
}: OptionsProps) => {
  return (
    <div>
      <button
        key={option.answerText}
        className={`text-black p-3 w-full rounded-lg shadow-md cursor-pointer text-start ${
          selectedAnswers[currentQuestionIndex] === option.answerText
            ? "bg-gray-50 border border-solid border-blue-500"
            : "bg-gray-200 hover:bg-gray-100 "
        }`}
        onClick={() => handleSelectAnswer(option.answerText)}
      >
        {option.answerText}
      </button>
    </div>
  );
};

export default Options;
