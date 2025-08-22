import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router";
export default function Card() {
  const [rating, setRating] = useState("");
  const navigate = useNavigate();
  const btnClass =
    "bg-cust-Grey-700 w-10 h-10 rounded-full flex justify-center items-center  hover:bg-cust-Orange-500 hover:text-cust-Grey-900 cursor-pointer";

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();

    setRating(event.currentTarget.value);
  }

  function handleSubmit(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    navigate(`/success?rating=${encodeURIComponent(rating)}`);
  }

  return (
    <main className="min-h-screen bg-cust-Grey-950 flex items-center justify-center px-8">
      <section className="flex flex-col justify-between bg-cust-Grey-900 min-h-96 p-6 rounded-2xl lg:w-1/3 font-overpass">
        <div className="bg-cust-Grey-700 w-10 h-10 rounded-full flex justify-center items-center">
          <img className="w-4" src="/icon-star.svg" alt="Star icon" />
        </div>

        <h1 className="text-cust-White text-2xl font-bold">How did we do?</h1>
        <p className="text-cust-Grey-500">
          Please let us know how we did with your support request. All feedback
          is appreciated to help us improve our offering!
        </p>

        <div
          role="group"
          aria-label="Rating selection"
          className="flex justify-between"
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              value={value}
              onClick={handleClick}
              className={`${btnClass} ${
                rating === String(value)
                  ? "bg-cust-White text-cust-Grey-900"
                  : "text-cust-White"
              }`}
              aria-pressed={rating === String(value)}
              aria-label={`Rate ${value} out of 5`}
            >
              {value}
            </button>
          ))}
        </div>
        <button
          onClick={handleSubmit}
          className={`p-3 uppercase font-overpass font-bold bg-cust-Orange-500 text-cust-Grey-900 hover:bg-cust-White rounded-3xl ${
            rating ? "cursor-pointer" : " cursor-not-allowed"
          }`}
          disabled={!rating}
          aria-disabled={!rating}
        >
          Submit
        </button>
      </section>
    </main>
  );
}
