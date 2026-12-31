// ponytail: not a link, because the agreement has no page to open yet.
export function AgreementNote({ entity }: { entity: string }) {
  return (
    <p>
      By clicking “Next” you represent that you are an authorized agent of the legal entity {entity} and
      that you are binding such legal entity to the{" "}
      <span className="font-medium text-brand">Oracle Restaurants eStore Master Agreement</span> and the
      disclaimer in the sample Terms of Service.
    </p>
  );
}
