import { ClientEffects } from "@/components/client-effects";
import { JsonLd } from "@/components/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <main id="main" />
      <ClientEffects />
    </>
  );
}
