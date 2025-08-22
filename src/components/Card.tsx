import { useState } from "react";
export default function Card() {
  const [rating, setRating] = useState("");
  const btnClass =
    "bg-cust-Grey-700 w-10 h-10 rounded-full flex justify-center items-center text-cust-White hover:bg-cust-Orange-500 cursor-pointer";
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
          <button className={btnClass}>1</button>
          <button className={btnClass}>2</button>
          <button className={btnClass}>3</button>
          <button className={btnClass}>4</button>
          <button className={btnClass}>5</button>
        </div>
        <button className="bg-cust-Orange-500 p-3 uppercase font-overpass font-bold text-cust-Grey-900 rounded-3xl hover:bg-cust-White cursor-pointer">
          Submit
        </button>
      </section>
    </main>
  );
}
