"use client";

import { useEffect } from "react";
import { PROFILE } from "@/data/profile";
import { CASE_STUDIES } from "@/data/projects";
import { DRIVE_VIDEOS, getDriveViewUrl } from "@/data/videos";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_ROLES,
  MINISTERIAL_RECOGNITION,
} from "@/data/experience";

interface ModelContextToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextApi {
  registerTool: (tool: ModelContextToolDefinition) => void;
  unregisterTool?: (name: string) => void;
}

declare global {
  interface Navigator {
    modelContext?: ModelContextApi;
  }
}

export function WebMcpTools() {
  useEffect(() => {
    const mc =
      typeof navigator !== "undefined" ? navigator.modelContext : undefined;
    if (!mc || typeof mc.registerTool !== "function") return;

    const tools: ModelContextToolDefinition[] = [
      {
        name: "get_profile",
        description:
          "Return structured biography, role, metrics, capabilities, and direct contact info for Phal Norakrattanak.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
        execute: () => ({
          name: PROFILE.name,
          khmerName: PROFILE.khmerName,
          role: PROFILE.headlineRole,
          secondaryRole: PROFILE.secondaryRole,
          organization: PROFILE.currentOrg,
          location: PROFILE.location,
          availability: PROFILE.availability,
          summary: PROFILE.heroLead,
          stats: PROFILE.stats,
          capabilities: PROFILE.capabilities,
          contact: {
            email: PROFILE.contact.email,
            phone: PROFILE.contact.phoneDisplay,
            telegram: PROFILE.contact.telegramHref,
            visitKratie: PROFILE.contact.visitKratieUrl,
            website: "https://phalnorakrattanak.com",
          },
        }),
      },
      {
        name: "list_projects",
        description:
          "List featured marketing campaigns, event activations, and production case studies by Phal Norakrattanak.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Optional keyword filter across project title, partner, or category.",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const q =
            typeof args?.query === "string"
              ? args.query.trim().toLowerCase()
              : "";
          const items = q
            ? CASE_STUDIES.filter((p) =>
                `${p.title} ${p.partner} ${p.tracks.join(" ")} ${p.summary}`
                  .toLowerCase()
                  .includes(q)
              )
            : CASE_STUDIES;
          return {
            count: items.length,
            projects: items.map((p) => ({
              slug: p.slug,
              title: p.title,
              partner: p.partner,
              role: p.role,
              tracks: p.tracks,
              date: p.date,
              headlineMetric: p.headlineMetric,
              summary: p.summary,
              metrics: p.metrics,
              url: "https://phalnorakrattanak.com/work/",
            })),
          };
        },
      },
      {
        name: "list_videos",
        description:
          "List commercial films, campaigns, documentaries, and 9:16 vertical social reels with Google Drive links.",
        inputSchema: {
          type: "object",
          properties: {
            format: {
              type: "string",
              enum: ["all", "film", "reel"],
              description: "Filter by video format: 'film', 'reel', or 'all'.",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const fmt = typeof args?.format === "string" ? args.format : "all";
          const items =
            fmt === "film" || fmt === "reel"
              ? DRIVE_VIDEOS.filter((v) => v.format === fmt)
              : DRIVE_VIDEOS;
          return {
            count: items.length,
            videos: items.map((v) => ({
              id: v.id,
              title: v.title,
              client: v.client,
              category: v.category,
              format: v.format,
              url: getDriveViewUrl(v.fileId),
            })),
          };
        },
      },
      {
        name: "list_experience",
        description:
          "Return career timeline, Ministerial Recognition, education, and certifications for Phal Norakrattanak.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
        execute: () => ({
          ministerialRecognition: MINISTERIAL_RECOGNITION,
          roles: EXPERIENCE_ROLES,
          education: EDUCATION,
          certifications: CERTIFICATIONS,
        }),
      },
    ];

    for (const tool of tools) {
      try {
        mc.registerTool(tool);
      } catch {
        // Ignore if already registered or unsupported by host runtime
      }
    }

    return () => {
      if (typeof mc.unregisterTool === "function") {
        for (const tool of tools) {
          try {
            mc.unregisterTool(tool.name);
          } catch {
            // Ignore cleanup errors
          }
        }
      }
    };
  }, []);

  return null;
}
