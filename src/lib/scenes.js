// Which moving picture (src/ui/Scene.jsx) goes with a topic, from the words in
// its title. The first rule that matches wins. A rule with two pictures is there
// so that neighbouring cards don't show the same one.
const RULES = [
  [/spreadsheet|modelling|mail merge|manipulating data/i, ["sheet"]],
  [/graph|visualisation|data and analysis/i, ["chart", "sheet"]],
  [/database|organising and handling/i, ["sql", "sheet"]],
  [/secur|encrypt|privacy/i, ["cipher", "shield"]],
  [/boolean|logic gate/i, ["logic"]],
  [/html|css|web|digital literacy|operating online|online environment/i, ["web", "network"]],
  [/image|graphics|animation|video/i, ["pixels"]],
  [/document|layout|style|\bpresentation|audience|proofing|copyright|ownership/i, ["page", "window"]],
  [/number|encoding|representation|representing|^data$/i, ["numbers", "wave"]],
  [/structur|data types/i, ["array", "sort"]],
  [/storage|file/i, ["disk"]],
  [/flowchart|life cycle|management|development|practice$|control/i, ["flow", "trace"]],
  [/algorithm|problem.solving|computational thinking/i, ["sort", "flow"]],
  [/python/i, ["python", "trace"]],
  [/programming|program|javascript|c language|functions/i, ["trace", "array", "python"]],
  [/internet/i, ["network", "web"]],
  [/network|internet|communication|connectivity|transmission|e.?commerce|online/i, ["network", "wave"]],
  [/intelligence|expert|emerging|enabling|automated/i, ["brain", "io"]],
  [/impact|effects|society|issues|divide|ethics|picture|entrepreneur|organisations/i, ["people"]],
  [/input|devices|applications|uses|applying|operating/i, ["io", "disk"]],
  [/hardware|processor|computer|computing|system|machine/i, ["cpu", "io"]],
  [/software/i, ["window", "io"]],
];

/** A picture's name for each title, in order. */
export function scenesFor(titles) {
  const names = [];
  for (const title of titles) {
    const options = RULES.find(([words]) => words.test(title))?.[1] || ["io", "cpu"];
    // The cards above and beside this one are among the last three
    names.push(options.find((o) => !names.slice(-3).includes(o)) || options[0]);
  }
  return names;
}
