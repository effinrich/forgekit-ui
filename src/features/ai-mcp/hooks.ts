import { useEffect, useState } from "react"
import { fetchArtifactText } from "./api"

export const GENERATED_ARTIFACTS = [
  {
    id: "registry",
    label: "registry.json",
    fileName: "registry.json",
    pathHint: "/registry.json · forgekit://registry · Machine-readable schemas & variants",
    mimeType: "application/json",
    url: "/registry.json"
  },
  {
    id: "skill",
    label: "SKILL.md",
    fileName: "SKILL.md",
    pathHint: "/SKILL.md · forgekit://skill",
    mimeType: "text/markdown",
    url: "/SKILL.md"
  },
  {
    id: "llms",
    label: "llms.txt",
    fileName: "llms.txt",
    pathHint: "/llms.txt · forgekit://llms",
    mimeType: "text/plain",
    url: "/llms.txt"
  },
  {
    id: "llms-full",
    label: "llms-full.txt",
    fileName: "llms-full.txt",
    pathHint: "/llms-full.txt · Full 85-component API & token manual",
    mimeType: "text/plain",
    url: "/llms-full.txt"
  }
] as const

export type ArtifactId = (typeof GENERATED_ARTIFACTS)[number]["id"]

export type ArtifactLoadState = {
  status: "loading" | "ready" | "error"
  content: string
  error: string | null
}

function initialArtifactStates(): Record<ArtifactId, ArtifactLoadState> {
  return {
    registry: { status: "loading", content: "", error: null },
    skill: { status: "loading", content: "", error: null },
    llms: { status: "loading", content: "", error: null },
    "llms-full": { status: "loading", content: "", error: null }
  }
}

export function isArtifactId(value: string): value is ArtifactId {
  return GENERATED_ARTIFACTS.some((artifact) => artifact.id === value)
}

export function useGeneratedArtifacts() {
  const [artifactStates, setArtifactStates] =
    useState<Record<ArtifactId, ArtifactLoadState>>(initialArtifactStates)

  useEffect(() => {
    let cancelled = false

    void Promise.all(
      GENERATED_ARTIFACTS.map(async (artifact) => {
        try {
          const content = await fetchArtifactText(artifact.url)
          if (cancelled) {
            return
          }
          setArtifactStates((prev) => ({
            ...prev,
            [artifact.id]: { status: "ready", content, error: null }
          }))
        } catch (error: unknown) {
          if (cancelled) {
            return
          }
          const message =
            error instanceof Error && error.message
              ? `Failed to load ${artifact.url}: ${error.message}`
              : `Failed to load ${artifact.url}`
          setArtifactStates((prev) => ({
            ...prev,
            [artifact.id]: { status: "error", content: "", error: message }
          }))
        }
      })
    )

    return () => {
      cancelled = true
    }
  }, [])

  return artifactStates
}
