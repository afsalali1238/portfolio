import { createFileRoute } from "@tanstack/react-router";
import { seo, SITE_URL, SITE_NAME, AUTHOR } from "../../lib/site";
import { getDispatchByPath, getNextAndPrevDispatches } from "../../data/dispatches";
import { ArticleLayout } from "../../components/site/ArticleConnect";

const PATH = "/notes/the-dream-machine";
const dispatch = getDispatchByPath(PATH)!;
const { prev, next } = getNextAndPrevDispatches(PATH);

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "The Dream Machine: Why Taste and Better References Beat 20 Years of Craft",
  description:
    "Why taste and better references beat 20 years of craft in the AI era: the machine brings the speed, we bring the reference.",
  author: {
    "@type": "Person",
    name: AUTHOR,
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  datePublished: "2026-11-30",
  inLanguage: "en-GB",
};

export const Route = createFileRoute("/notes/the-dream-machine")({
  head: () => ({
    ...seo({
      title: "The Dream Machine: No. 10 · forthe.tech",
      description:
        "Why taste and better references beat 20 years of craft in the AI era: the machine brings the speed, we bring the reference.",
      path: PATH,
      image: "/og/notes.png",
      type: "article",
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ARTICLE_SCHEMA) }],
  }),
  component: ArticlePage,
});

function ArticlePage() {
  return (
    <ArticleLayout dispatch={dispatch} prev={prev} next={next}>
      <>
        <p>A dream cannot create anything out of nothing.</p>

        <p>
          When we sleep, the brain does not invent a brand new world. It takes pieces of the day:
          a face from traffic, a song stuck in our head, a memory from ten years ago, and stitches
          them together.
        </p>

        <p>
          It is like the Paris scene in <em>Inception</em>. Cobb walks Ariadne through a dream and
          folds the street over their heads. He tells her never to recreate whole places from
          memory, only to borrow real details and build something new. Without real pieces to lean
          on, the dream falls apart.
        </p>

        <p>AI works the exact same way.</p>

        <p>
          It cannot invent from thin air. It takes pieces from different places and blends them
          together. Like a gyroscope, it spins fast, but it cannot hold its balance until we give
          it a real surface to spin on.
        </p>

        <div className="my-8 border-l-2 border-ink py-2 pl-6">
          <p className="font-serif text-2xl italic leading-snug text-ink">
            The machine brings the speed. We bring the reference.
          </p>
        </div>

        <h2 className="pt-6 font-serif text-3xl text-ink md:text-4xl">Steal Like an Artist</h2>

        <p>
          If we ask AI to build a dashboard or write a page, it gives us the same boring thing
          every other company has. It looks like homework.
        </p>

        <p>Things change the moment we pull references from outside our own lane.</p>

        <p>
          Austin Kleon wrote a whole book about this called <em>Steal Like an Artist</em>. Nothing
          is completely original. Good work is just a smart remix. Tarantino took old kung fu
          films, westerns, and cheap paperbacks, and mixed them into <em>Pulp Fiction</em>. A chef
          puts a street food spice on a fine dining plate. None of the ingredients are new. The mix
          is.
        </p>

        <p>
          Most people never get there because they only look at three competitors in their own
          industry and say, &ldquo;Make us something like this.&rdquo;
        </p>

        <p>That is just copying the paint on the wall.</p>

        <p>
          When we see something that works, we ask one simple question: why did we stop and look?
          Maybe it showed the one number that mattered. Sometimes it cut three clicks out of a
          boring job. Or it just said in one line what everyone else took a page to explain.
        </p>

        <p>
          Once we see the trick, we throw away the wrapper and hand that rule to the AI for our own
          problem.
        </p>

        <p>
          This is why what we consume matters. Every good film we watch, every book we read, and
          every clean product we use leaves a dot in our head. Consuming good work and understanding
          why it works gives us dots from different worlds. Taste is knowing how to connect those
          dots to see the bigger picture.
        </p>

        <h2 className="pt-6 font-serif text-3xl text-ink md:text-4xl">
          Nobody Cares About the Last 20%
        </h2>

        <p>Before these tools, the climb was slow.</p>

        <p>
          A beginner started at the bottom and spent years just learning where the buttons were. A
          20-year veteran sat near the top. That gap was a wall.
        </p>

        <p>
          Today, anyone with good taste and a clear reference gets 80% of the way there before
          lunch.
        </p>

        <p>
          Think about photography. Twenty years ago, we needed film, a darkroom, and years of
          practice just to get a clean shot. Today, a phone in our pocket takes a great photo in
          one tap. The person who spent twenty years in the darkroom still knows things nobody else
          knows. The problem is, most people looking at the photo cannot tell the difference.
        </p>

        <p>
          Or think about ordering food on a Friday night. Nobody cares how neat the kitchen&rsquo;s
          spreadsheet is, or how fancy the delivery app&rsquo;s code looks under the hood. People
          care if the food arrives hot and on time.
        </p>

        <p>
          Reaching 80% on the craft already meets 90% to 95% of what the audience actually expects.
          The expert sees every flaw in that last slice. Everyone else just sees that it works.
        </p>

        <h2 className="pt-6 font-serif text-3xl text-ink md:text-4xl">
          The Bodybuilder Trap: Flexing for the Judges
        </h2>

        <p>This is where experts get stuck.</p>

        <p>
          When someone spends years perfecting a craft, they slowly stop building for the person
          using it. They start building for the other experts in the room.
        </p>

        <p>
          It is like competitive bodybuilders before a show. They starve themselves of water until
          every vein pops out under the stage lights. Only the judges and other bodybuilders think
          that looks good. Normal people walk past and think it looks painful.
        </p>

        <p>We see the same thing at work every day.</p>

        <p>
          Developers spend three months building a giant system when a simple script would fix the
          problem today. Designers spend two days moving a button three pixels to the left. Writers
          polish a sentence for an hour while the reader already closed the tab.
        </p>

        <p>They are flexing for the judges.</p>

        <p>
          Meanwhile, someone from outside the field steps in with a clear reference, good taste,
          and an AI tool. They do not care about the rules of the club. They get it 80% right by
          noon, ship it by four, and solve the real problem.
        </p>

        <p>
          In a famous <em>60 Minutes</em> interview, music producer Rick Rubin was asked what he
          actually gets paid for, since he admits he cannot play instruments or work the
          soundboard.
        </p>

        <div className="my-8 border-l-2 border-ink py-2 pl-6">
          <p className="font-serif text-2xl italic leading-snug text-ink">
            &ldquo;The confidence that I have in my taste.&rdquo;
          </p>
        </div>

        <p>
          That is the whole game now. We are entering the Rick Rubin era. The machine handles the
          technical work. What matters now is what we notice, what we collect, and what we choose to
          ship.
        </p>

        <p>Have good taste. Consume good things for reference.</p>
      </>
    </ArticleLayout>
  );
}
