/** First-run seed data for The Margin (all original writing, fictional authors). */
import type { DB } from "./db";

const authors = [
  ["maya-chen", "Maya Chen", "Editor-in-chief", "Maya has covered technology and culture for fifteen years. She founded The Margin to make room for slower, better journalism.", "#E5382D"],
  ["idris-bello", "Idris Bello", "Senior writer, Cities", "Idris writes about the places we live and the people who design them. Former urban planner in Lagos and Rotterdam.", "#1F4E79"],
  ["sofia-lind", "Sofia Lind", "Science editor", "Sofia translates research into stories. She has a PhD in marine biology and an allergy to hype.", "#2E7D5B"],
  ["arjun-rao", "Arjun Rao", "Culture critic", "Arjun reviews books, film and the occasional very good sandwich.", "#7A4E9E"],
];
const cats = [
  ["technology", "Technology", "How tools change the way we live and work."],
  ["cities", "Cities", "Design, housing, transport and the future of urban life."],
  ["science", "Science", "Discoveries, explained without the hype."],
  ["culture", "Culture", "Books, film, art and the ideas behind them."],
  ["work", "Work", "Careers, management and the changing office."],
];

const P = (...paras: string[]) => paras.join("\n\n");
const posts: [string, string, string, number, number, number, string][] = [
  ["The quiet return of the neighbourhood library", "Libraries are reinventing themselves as tool sheds, studios and warm rooms — and cities are noticing.", P(
    "On a wet Tuesday morning in Rotterdam, the busiest room in the central library isn't the reading room. It's the repair café on the ground floor, where volunteers fix toasters and bicycle lights while their owners wait with coffee.",
    "## More than books", "Across Europe and Asia, libraries are quietly becoming the most flexible civic buildings we have. They lend sewing machines and 3D printers, host language exchanges and, in the coldest weeks of winter, open as warm rooms for anyone who needs one.",
    "> A library is the last place in the city where you can stay all day without buying anything.",
    "## Why it works", "The secret is trust. Libraries already have the staff, the opening hours and the reputation. Adding new services costs far less than building something new — and people actually show up.",
    "## What comes next", "Planners are starting to design libraries as neighbourhood anchors from the outset: ground floors open to the street, flexible rooms, and long opening hours. The book, it turns out, was only ever the beginning."), 1, 2, 1, "#E5382D"],
  ["Why your next phone might last ten years", "Repairable design, longer software support and new right-to-repair laws are changing the economics of the smartphone.", P(
    "For a decade, the phone upgrade cycle felt like a law of nature. Every two or three years, a battery would fade or an update would stop arriving, and we would buy again.",
    "## The law steps in", "New regulations now require manufacturers to supply spare parts and software updates for far longer. Batteries must be replaceable by ordinary users with ordinary tools.",
    "## Design follows", "The result is phones built with screws instead of glue, modular cameras and published repair manuals. Early models are slightly thicker — and nobody seems to mind.",
    "## The bigger picture", "Most of a phone's carbon footprint comes from making it. Keeping one for ten years instead of three is one of the simplest climate wins available to almost everyone."), 0, 1, 2, "#1F4E79"],
  ["The ocean is louder than it used to be", "Shipping noise is reshaping how whales communicate. Scientists are testing surprisingly simple fixes.", P(
    "Whales sing across hundreds of kilometres. But in busy shipping lanes, their calls now compete with a constant low roar from propellers and engines.",
    "## Measuring the noise", "Underwater microphones show background noise in some regions has risen by more than ten decibels since the 1960s. For animals that navigate and find mates by sound, that is like living next to a motorway.",
    "## Slower is quieter", "Trials in which ships cut speed by 10–15% near whale habitats reduced noise dramatically, and saved fuel at the same time.",
    "> It's rare to find a climate measure that also helps biodiversity and costs almost nothing. This is one."), 1, 3, 3, "#2E7D5B"],
  ["The four-day week, two years later", "Early pilots looked like a fad. The companies that kept going have learned some hard lessons.", P(
    "When dozens of companies trialled a four-day week, headlines celebrated happier staff and steady productivity. Two years on, what has really changed?",
    "## What stuck", "Most firms kept the policy. Meetings shrank, focus time grew, and recruitment became noticeably easier.",
    "## What didn't", "Customer-facing teams struggled most. Several companies moved to staggered schedules rather than a shared day off.",
    "## The real lesson", "The four-day week works less as a perk than as a forcing function: it makes organisations decide what actually matters."), 0, 5, 1, "#C49A2C"],
  ["In praise of the slow novel", "A new wave of long, patient fiction is finding readers who are tired of being rushed.", P(
    "Bestseller lists are full of short chapters, cliffhangers and twists. Yet some of the year's most talked-about books are seven hundred pages long and proudly unhurried.",
    "## Attention as a pleasure", "Readers describe these books as a refuge — a place where nothing needs to be skimmed.",
    "> The slow novel asks for your time and gives you back your attention.",
    "## Why now?", "Perhaps because everything else is fast. The slow novel offers what feeds can't: depth, memory and the rare feeling of being fully absorbed."), 1, 4, 4, "#7A4E9E"],
  ["How Seoul fixed its traffic by removing a motorway", "Twenty years after an elevated highway came down, the river beneath it changed the city.", P(
    "In 2003, Seoul began tearing down an elevated motorway that carried 170,000 cars a day. Many predicted gridlock. Instead, traffic adapted and a buried stream returned to daylight.",
    "## Induced demand in reverse", "Remove road space and some trips simply disappear — people change routes, times or modes.",
    "## A new spine", "Today the restored stream is a five-kilometre park that cools the city centre by several degrees in summer."), 0, 2, 2, "#1F4E79"],
  ["What AI can't do in a newsroom", "Automation is handling transcripts and translations. Judgement is still very human.", P(
    "Newsrooms have quietly adopted AI tools for transcription, translation and summarising long documents. Reporters say they save hours each week.",
    "## The limits", "What the tools can't do is decide what matters, verify a source or sit with a grieving family. Those remain the heart of the job.",
    "## A useful assistant", "The best newsrooms treat AI like a junior researcher: helpful, fast and always double-checked."), 0, 1, 1, "#141414"],
  ["The surprising science of boredom", "Boredom isn't empty time — it's a signal. Researchers are learning to read it.", P(
    "Psychologists once treated boredom as a nuisance. New research suggests it is a useful alarm, telling us that what we're doing no longer fits our goals.",
    "## Boredom and creativity", "In experiments, people who completed a dull task first came up with more creative ideas afterwards.",
    "## Don't fill every gap", "Reaching for a phone at every idle moment may rob us of the restlessness that leads somewhere new."), 0, 3, 3, "#2E7D5B"],
  ["Managing people you've never met", "Remote leadership has its own skills — and most managers were never taught them.", P(
    "A growing share of managers now lead teams they have rarely, if ever, met in person.",
    "## Write it down", "The best remote managers over-communicate in writing: decisions, context and expectations, all in one place.",
    "## Make space for small talk", "Casual conversation doesn't happen by accident online. Good leaders schedule it — and protect it."), 0, 5, 2, "#C49A2C"],
  ["Cinema's new golden age is happening on small screens", "Mid-budget films have found a second life. Directors are adjusting how they shoot.", P(
    "The mid-budget drama nearly vanished from cinemas. Streaming brought it back, and directors are rethinking framing, sound and pacing for living rooms.",
    "## Intimacy over spectacle", "Close-ups and quiet dialogue play better at home than vast battle scenes.",
    "## The cinema survives", "Big screens are now for events. Everything else finds its audience on the sofa."), 0, 4, 4, "#7A4E9E"],
];

export function seed(conn: DB) {
  const now = Date.now();
  authors.forEach((a) => conn.prepare("INSERT INTO authors (slug, name, role, bio, color) VALUES (?,?,?,?,?)").run(...a));
  cats.forEach((c) => conn.prepare("INSERT INTO categories (slug, name, blurb) VALUES (?,?,?)").run(...c));
  posts.forEach(([title, dek, body, featured, cat, author, cover], i) => {
    const date = new Date(now - (i * 3 + 1) * 864e5).toISOString();
    const slug = title.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
    conn.prepare("INSERT INTO posts (slug, title, dek, body, cover, category_id, author_id, featured, published, published_at, updated_at, views) VALUES (?,?,?,?,?,?,?,?,1,?,?,?)")
      .run(slug, title, dek, body, cover, cat, author, featured, date, date, 300 + ((i * 937) % 4200));
  });
}
