import { createClient } from "next-sanity";

export const projectId = "ayilzoai";
export const dataset = "production";
export const apiVersion = "2024-01-01";

const isSanityConfigured = projectId && /^[a-z0-9-]+$/.test(projectId);

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

export const previewClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      token: process.env.SANITY_API_TOKEN,
    })
  : null;
