// app/rezension/page.tsx — Server Component
import ReviewForm from "@/app/components/ReviewForm";
import ReviewList from "@/app/components/ReviewList";
import { getReviews } from "@/app/actions";

export type Review = Awaited<ReturnType<typeof getReviews>>[number];

export default async function RezensionPage() {
  const reviews = await getReviews();

  return (
    <>
      <h1 className="text-3xl font-bold mb-4">Rezension</h1>
      <p className="text-gray-600 mb-6">
        Hinterlasse einen Kommentar. Dein Name ist optional und wird als anonym gespeichert,
        wenn du ihn leer lässt.
      </p>

      <ReviewForm />
      <ReviewList reviews={reviews} />
    </>
  );
}