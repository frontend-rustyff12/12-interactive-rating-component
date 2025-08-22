import { useSearchParams } from "react-router";

export default function Success() {
  const [searchParams] = useSearchParams();
  const submitted = searchParams.get("rating");
  return (
    <main className="min-h-screen bg-cust-Grey-950 flex items-center justify-center px-8">
      <section className="flex flex-col justify-between items-center bg-cust-Grey-900 min-h-96 p-8 rounded-2xl lg:w-1/3 font-overpass">
        <img
          className="w-34 h-24"
          src="/illustration-thank-you.svg"
          alt="Image of company logo"
        />
        <h2 className="bg-cust-Grey-700 text-cust-Orange-500 px-3 py-1 text-sm rounded-3xl">
          You selected {submitted} out of 5
        </h2>
        <h3 className="text-cust-White text-2xl font-bold">Thank you!</h3>
        <p className="text-center text-sm text-cust-Grey-500">
          We appreciate you taking the time to give a rating. If you ever need
          more support, don’t hesitate to get in touch!
        </p>
      </section>
    </main>
  );
}
