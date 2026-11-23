import { CloudProviderInfo, CloudServiceItem } from "./types";
import { cloudProviders } from "./cloudProviders";
import { azureServices } from "./azureServices";
import { awsServices } from "./awsServices";
import { gcpServices } from "./gcpServices";
import { hybridCloudServices } from "./hybridServices";
import { multiCloudServices } from "./multiCloudServices";

export * from "./types";
export * from "./cloudProviders";
export * from "./azureServices";
export * from "./awsServices";
export * from "./gcpServices";
export * from "./hybridServices";
export * from "./multiCloudServices";

const allCloudServices: CloudServiceItem[] = [
  ...azureServices,
  ...awsServices,
  ...gcpServices,
  ...hybridCloudServices,
  ...multiCloudServices,
];

export function getAllCloudServices(): CloudServiceItem[] {
  return allCloudServices;
}

export function getProvider(slug: string): CloudProviderInfo | undefined {
  return cloudProviders[slug];
}

export function getProviderServices(providerSlug: string): CloudServiceItem[] {
  return allCloudServices.filter((s) => s.providerSlug === providerSlug);
}

export function getCloudService(
  providerSlug: string,
  serviceSlug: string
): CloudServiceItem | undefined {
  return allCloudServices.find(
    (s) => s.providerSlug === providerSlug && s.slug === serviceSlug
  );
}

export const supportedCloudProviders = [
  "azure",
  "aws",
  "gcp",
  "hybrid-cloud",
  "multi-cloud",
];
