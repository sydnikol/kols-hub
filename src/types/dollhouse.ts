/**
 * Dollhouse / ChronoMuse shared types.
 *
 * The data modules in src/data (rooms, rooms15, aiTeachers, ancestralGuides,
 * historicalFigures) import from '../types/dollhouse', but this module was
 * never committed to the repo. It is recreated here as permissive types that
 * match how the data files actually use these names, so the data modules
 * type-check without any runtime change (types are erased at compile time).
 */

export type RoomId = string;

export type AIPersonality = string;

export type HistoricalFigureId = string;

export interface RoomTheme {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  aesthetic: string;
  mood: string;
  lowStimMode: {
    enabled: boolean;
    reducedMotion: boolean;
    mutedColors: boolean;
  };
  [key: string]: any;
}

export interface Room {
  id: RoomId;
  [key: string]: any;
}

export interface AITeacher {
  id: string;
  [key: string]: any;
}

export interface ChronoMuse {
  name: string;
  [key: string]: any;
}

export interface AncestralGuide {
  id: string;
  [key: string]: any;
}

export interface AncestralPractice {
  [key: string]: any;
}

export interface HistoricalFigure {
  id: HistoricalFigureId;
  [key: string]: any;
}

export interface Quote {
  [key: string]: any;
}

export interface Lesson {
  [key: string]: any;
}

export interface Writing {
  [key: string]: any;
}
