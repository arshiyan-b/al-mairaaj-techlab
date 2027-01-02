import { Binary, Braces, CircuitBoard, Code2, Database, Globe, SquareTerminal } from "lucide-react";
import { lazy } from "react";

export const PEARSON_HOME = "/pearson/igcse-computer-science";

export const TOOLS = [
  { slug: "pearson-pseudocode", scene: "trace", boards: ["pearson"], to: `${PEARSON_HOME}/playground`, title: "Pearson pseudocode", blurb: "Run 4CP0 pseudocode, step through it and check your trace table.", Icon: SquareTerminal },
  { slug: "pseudocode", scene: "table", boards: ["caie", "akueb"], title: "Cambridge pseudocode", blurb: "Run 2210, 0478 and 9618 pseudocode and get a trace table.", Icon: Braces, Component: lazy(() => import("../tools/Pseudocode")) },
  { slug: "python", scene: "python", title: "Python", blurb: "Write and run Python 3 without installing anything.", Icon: Code2, Component: lazy(() => import("../tools/Python")) },
  { slug: "sql", scene: "sql", title: "SQL", blurb: "Query a practice database of students and classes.", Icon: Database, Component: lazy(() => import("../tools/Sql")) },
  { slug: "web", scene: "web", title: "Web page", blurb: "Write HTML, CSS and JavaScript beside the finished page.", Icon: Globe, Component: lazy(() => import("../tools/Web")) },
  { slug: "logic", scene: "logic", title: "Logic gates", blurb: "Turn an expression into a circuit and a truth table.", Icon: CircuitBoard, Component: lazy(() => import("../tools/Logic")) },
  { slug: "numbers", scene: "numbers", title: "Number bases", blurb: "Convert denary, binary and hexadecimal, with the working.", Icon: Binary, Component: lazy(() => import("../tools/Numbers")) },
].map((t) => ({ to: `/tools/${t.slug}`, ...t }));
/** The tools for one board, each opening inside that board's pages. With no board, all of them. */
export const toolsFor = (board) => TOOLS.filter((t) => !board || !t.boards || t.boards.includes(board)).map((t) => ({ ...t, to: toolPath(t, board) }));
export const toolPath = (tool, board) => (board && tool.Component ? `/${board}/tools/${tool.slug}` : tool.to);
export const findTool = (slug) => TOOLS.find((t) => t.slug === slug);

/** Which tool runs each kind of code block in a lesson. */
export const TOOL_FOR = { pearson: "pearson-pseudocode", pseudocode: "pseudocode", python: "python", sql: "sql", html: "web", javascript: "web", logic: "logic" };

const SIM = "https://simulators.almairaaj.com/";
export const SIMULATORS = [
  { slug: "binary-and-hexadecimal", title: "Binary and Hexadecimal", blurb: "Flip eight bits and read them three ways." },
  { slug: "sorting-and-searching", title: "Sorting and Searching", blurb: "Step through three sorts and two searches." },
  { slug: "network-topologies", title: "Network Topologies", blurb: "Send messages across a network, then break it." },
  { slug: "packet-switching", title: "Packet Switching", blurb: "Split a message up and watch each packet's route." },
  { slug: "hard-disk", title: "Hard Disk Drive", blurb: "Take a drive apart and watch it find data." },
  { slug: "optical-storage", title: "Optical Storage", blurb: "See how a laser reads CDs, DVDs and Blu-rays." },
].map((s) => ({ ...s, url: SIM + s.slug, thumb: `/thumbs/${s.slug}.webp` }));
export const findSimulator = (slug) => SIMULATORS.find((s) => s.slug === slug);
