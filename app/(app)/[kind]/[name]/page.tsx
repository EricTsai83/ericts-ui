import { BaseItemPage } from "@/components/registry-item-page/base-item-page";
import { createRegistryItemRoute } from "@/components/registry-item-page/route";

const route = createRegistryItemRoute({
  style: "base",
  ItemPage: BaseItemPage,
});

export const dynamicParams = false;

export const generateStaticParams = route.generateStaticParams;

export const generateMetadata = route.generateMetadata;

export default route.Page;
