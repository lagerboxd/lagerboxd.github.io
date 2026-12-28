import { Empty } from "../components/ui";

export const Missing = () => (
  <Empty title="That page doesn't exist" hint="The bar may have been removed from the list."><a className="btn" href="#/">See all bars</a></Empty>
);
