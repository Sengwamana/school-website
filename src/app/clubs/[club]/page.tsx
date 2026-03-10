import { notFound } from "next/navigation";
import { ClubPage } from "@/components/clubs/ClubPage";
import { clubsDetails, type ClubKey } from "@/data/clubsData";

export function generateStaticParams() {
  return Object.keys(clubsDetails).map((club) => ({ club }));
}

export default async function ClubDetailPage({
  params,
}: {
  params: Promise<{ club: string }>;
}) {
  const { club } = await params;
  const clubKey = club as ClubKey;
  const clubDetail = clubsDetails[clubKey];

  if (!clubDetail) {
    notFound();
  }

  return <ClubPage club={clubDetail} />;
}
