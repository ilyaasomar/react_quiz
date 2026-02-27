interface ResultProps {
  score: number;
  total: number;
  userResult?: {
    userResultArray?: {
      questionIndex: number;
      answerText: string;
      isCorrect: boolean;
    }[];
  } | null;
}
const Result = ({ score, total, userResult }: ResultProps) => {
  console.log(userResult);
  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div>
        <h2 className="font-bold text-xl text-center">Here is your result</h2>
      </div>
      <div className="p-3 rounded-lg w-full max-w-2xl">
        {/* list selected questions with selected options */}
        <div className="mt-5 flex flex-col space-y-3">
          {userResult?.userResultArray?.map((res) => (
            <div className="flex items-center justify-center gap-x-3">
              <div className="bg-blue-400 w-15 h-10 rounded-md text-white flex items-center justify-center">
                <p className="font-medium text-lg text-center">
                  {res?.questionIndex + 1}
                </p>
              </div>
              <button
                key={res.answerText}
                className={`text-black p-3 w-full rounded-lg shadow-md cursor-pointer text-start  
              ${res.isCorrect ? "bg-green-300" : "bg-red-300"}
              `}
              >
                {res.answerText}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center space-x-3">
        <p
          className={`text-lg font-bold ${
            score >= 3 ? "text-green-500" : "text-red-500"
          }`}
        >
          Your score is: {score} out of {total}
        </p>
      </div>
    </div>
  );
};

export default Result;
