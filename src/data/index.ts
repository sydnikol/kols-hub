// Data exports for Kol's Dollhouse
// ==================================

// Entertainment databases
export * from './entertainment-center-database';
export * from './anna-archive-media-database';
export * from './art-creative-database';
export * from './gaming-database';

// Learning databases
export * from './language-learning-database';
export * from './openculture-database';

// Crafts databases
export * from './sewing-crafts-database';

// Health & Life System
export * from './kol-master-feature-list';
export * from './sydney-complete-health-profile';

// Libre Resources (Open Source, Public Domain, Creative Commons)
export * from './libre-resources-complete';
export * from './rpg-systems';

// Explicit re-exports resolving star-export ambiguity (TS2308): several
// database modules define helpers with the same names. The barrel exports
// the first definer of each; consumers needing another module's version
// import that module directly (as LanguageLearningHub already does).
export { getFreeResources } from './art-creative-database';
export { getResourcesByCategory } from './gaming-database';
export { getEmbeddableResources } from './language-learning-database';
