import type { ElevationProfileData } from "../types"
import granjaPenalaraProfile from "./terrain/clasica/perfil-granja-penalara.json"

// Los JSON salen de build_classic_maps.py (MDT25 del IGN y agua de
// OpenStreetMap). TypeScript los infiere con arrays sueltos: aquí se tipan.
export const laGranjaToPenalara = granjaPenalaraProfile as ElevationProfileData
