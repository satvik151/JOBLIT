import { BuilderLayout } from "@/components/builder/BuilderLayout";
import { BuilderInit } from "./builder-init";

type Props = { params: { id: string } };

export default async function BuilderPage({ params }: Props) {
  const awaitedParams = await params;
  const { id } = awaitedParams;
  return (
    <>
      <BuilderInit resumeId={id} />
      <BuilderLayout />
    </>
  );
}
