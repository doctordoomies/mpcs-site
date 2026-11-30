import Link from "next/link";
import { Icon } from "@/lib/ui";
import { listPublished } from "@/lib/content";
import { currentSite } from "@/lib/site";
import { NewsCard } from "../_components/blocks";

export default async function Home() {
  const kits = [
    "Sword",
    "Axe",
    "UHC",
    "Crystal",
    "Netherite Pot",
    "SMP",
    "Mace",
  ];
  const news = await listPublished(currentSite(), "news", 1);
  return (
    <>
      <section className="champ-hero">
        <div className="wrap champ-stage">
          <div className="champ-copy">
            <h1>
              <img
                src="/brand/wordmark-dark.svg"
                alt="MPCS"
                width="520"
                height="159"
              />
              <span>
                MINECRAFT PvP
                <br />
                CHAMPIONSHIP SERIES
              </span>
            </h1>
            <p className="champ-title">
              A new stage.
              <br />A higher standard.
            </p>
            <p className="champ-intro">
              Four players. Seven kits. One championship.
              <br />
              Team-based Minecraft PvP, built for the long game.
            </p>
            <div className="champ-actions">
              <Link href="/format" className="btn">
                Explore the format <Icon name="arrow" size={16} />
              </Link>
              <Link href="/teams#register" className="text-action">
                Player &amp; team interest <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
          <div className="champ-emblem" aria-hidden="true">
            <div className="emblem-frame">
              <img
                src="/brand/symbol-dark.svg"
                alt=""
                width="400"
                height="400"
              />
            </div>
            <span className="emblem-caption">MPCS.GG</span>
          </div>
        </div>
        <div className="wrap season-rail">
          <div>
            <span className="status-dot" />
            Season 1 in development
          </div>
          <p>Dates and prize pool to be announced.</p>
          <Link href="/seasons">
            Season details <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>
      <section className="champ-format wrap">
        <div className="format-intro">
          <h2>
            Win as a team. <br />
            Prove it across <br />
            <span>every kit.</span>
          </h2>
          <p>
            Specialists have their moment. Complete teams have a series. Prepare
            your roster, read the draft, and adapt across a seven-kit pool.
          </p>
          <Link className="text-action" href="/rules">
            Read the rulebook <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="format-ledger">
          <div>
            <strong>4v4</strong>
            <p>
              Four starters.
              <br />
              Up to three substitutes.
            </p>
          </div>
          <div>
            <strong>Pick / ban</strong>
            <p>
              A strategic draft
              <br />
              before every series.
            </p>
          </div>
          <div>
            <strong>Best of 7</strong>
            <p>
              First to four wins.
              <br />
              Room to make a comeback.
            </p>
          </div>
        </div>
      </section>
      <section className="kit-band">
        <div className="wrap">
          <div className="kit-heading">
            <h2>Seven ways to compete.</h2>
            <Link href="/format" className="text-action">
              View the kit pool <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ul className="kit-roster">
            {kits.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap championship-next">
        <div className="next-season">
          <h2>
            The first season
            <br />
            starts with you.
          </h2>
          <p>
            Eight teams are planned for Season 1, through open qualifiers and
            invitations. Players, captains, and organisations can discuss
            participation with league operations.
          </p>
          <Link href="/qualifiers" className="btn">
            How qualification works <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="next-news">
          <h2>From the league</h2>
          {news.map((n) => (
            <NewsCard key={n.id} entry={n} />
          ))}
          <Link href="/news" className="text-action">
            All announcements <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>
      <section className="partner-panel">
        <div className="wrap partner-panel-inner">
          <h2>
            Help build the
            <br />
            competitive stage.
          </h2>
          <div>
            <p>
              Founding partnerships are open for discussion. Be part of the
              series from its first season.
            </p>
            <Link href="/partners" className="btn">
              Partner with MPCS <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
