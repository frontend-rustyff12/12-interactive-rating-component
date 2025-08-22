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

        <div className="flex justify-between">
          <button
            value="1"
            onClick={handleClick}
            className={`${btnClass} ${
              rating === "1"
                ? "bg-cust-White text-cust-Grey-900"
                : "text-cust-White"
            }`}
          >
            1
          </button>
          <button
            value="2"
            onClick={handleClick}
            className={`${btnClass} ${
              rating === "2"
                ? "bg-cust-White text-cust-Grey-900"
                : "text-cust-White"
            }`}
          >
            2
          </button>
          <button
            value="3"
            onClick={handleClick}
            className={`${btnClass} ${
              rating === "3"
                ? "bg-cust-White text-cust-Grey-900"
                : "text-cust-White"
            }`}
          >
            3
          </button>
          <button
            value="4"
            onClick={handleClick}
            className={`${btnClass} ${
              rating === "4"
                ? "bg-cust-White text-cust-Grey-900"
                : "text-cust-White"
            }`}
          >
            4
          </button>
          <button
            value="5"
            onClick={handleClick}
            className={`${btnClass} ${
              rating === "5"
                ? "bg-cust-White text-cust-Grey-900"
                : "text-cust-White"
            }`}
          >
            5
          </button>
        </div>
        <button
          onClick={handleSubmit}
          className="bg-cust-Orange-500 p-3 uppercase font-overpass font-bold text-cust-Grey-900 rounded-3xl hover:bg-cust-White cursor-pointer"
        >
          Submit
        </button>
      </section>
    </main>
  );
}
