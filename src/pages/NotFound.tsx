import { ContourLine } from "../components/Contour";
import { Button, Eyebrow } from "../components/ui";

export const NotFound = () => (
  <section className="relative overflow-hidden bg-night">
    <div className="wrap page-top flex min-h-[78vh] flex-col items-start gap-8 pb-40">
      <Eyebrow>[ 404 ]</Eyebrow>
      <h1 className="t-display max-w-[860px]">This path ends at a cliff</h1>
      <p className="max-w-[460px] text-mist">The page has moved, or it was never here. Turn round and take one of these instead.</p>
      <div className="flex flex-wrap gap-3">
        <Button to="/">Back to the home page</Button>
        <Button to="/buy" tone="outline">
          See homes for sale
        </Button>
      </div>
    </div>
    <ContourLine />
  </section>
);
