type TagRelation = { name: string } | { name: string }[] | null | undefined;

// Supabase returns a many-to-one relation (idea_tags -> tags) as a single object,
// while the untyped client infers an array, so both shapes are accepted.
export function tagNameFromRelation(relation: TagRelation): string | undefined {
  const tag = Array.isArray(relation) ? relation[0] : relation;
  return tag?.name;
}
