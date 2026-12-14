import { FacetItemPage } from "@/components/registry-item-page/facet-item-page";
import { createRegistryItemRoute } from "@/components/registry-item-page/route";

const route = createRegistryItemRoute({
  style: "facet",
  ItemPage: FacetItemPage,
});

export const dynamicParams = false;

export const generateStaticParams = route.generateStaticParams;

export const generateMetadata = route.generateMetadata;

export default route.Page;
