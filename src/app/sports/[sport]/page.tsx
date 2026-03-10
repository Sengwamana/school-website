import { notFound } from "next/navigation";
import { SportPage } from "@/components/sports/SportPage";
import { sportsDetails, type SportKey } from "@/data/sportsData";

export function generateStaticParams() {
  return Object.keys(sportsDetails).map((sport) => ({ sport }));
}

export default async function SportDetailPage({
  params,
}: {
  params: Promise<{ sport: string }>;
}) {
  const { sport } = await params;
  const sportKey = sport as SportKey;
  const sportDetail = sportsDetails[sportKey];

  if (!sportDetail) {
    notFound();
  }

  return <SportPage sport={sportDetail} />;
}
