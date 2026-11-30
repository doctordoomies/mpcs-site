import Link from "next/link";
import { flag, getSettings, listPublished, setting, str } from "@/lib/content";
import { Scoreboard, KitCard, NewsCard } from "../_components/blocks";
import { currentSite } from "@/lib/site";
export default async function Home() {
  const site = currentSite();
  const [settings, kits, seasons, news, partners] = await Promise.all([
    getSettings(site),
    listPublished(site, "kit"),
    listPublished(site, "season"),
    listPublished(site, "news", 3),
    listPublished(site, "partner"),
  ]);
  const season = seasons[0];
  return (
    <>
      <section className="hero">
        <div className="wrap cover">
          <img
            className="cover-wordmark"
            src="/brand/wordmark-mono-black.svg"
            width={292}
            height={72}
            alt="MPCS"
          />
          <div className="cover-body">
            <div>
              <h1>
                Seven kits.
                <br />
                One championship.
              </h1>
              <p className="lede">
                Team competition for Minecraft PvP. Season 1 is in development.
              </p>
              <div className="hero-actions">
                <Link href="/teams#register" className="btn">
                  Discuss participation
                </Link>
                <Link href="/format" className="btn btn-ghost">
                  The format
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="soon">
        <div className="wrap soon-inner">
          <div>
            <h2>{setting(settings, "coming_soon_title")}</h2>
            <p>{setting(settings, "coming_soon_text")}</p>
          </div>
          <Link href="/news" id="notify">
            Read announcements
          </Link>
        </div>
      </section>

      <section className="section championship-intro">
        <div className="wrap intro-layout">
          <h2>
            Minecraft PvP
            <br />
            as a team sport.
          </h2>
          <div className="intro-copy">
            <p className="lede">{setting(settings, "hero_intro")}</p>
            <div className="mv-grid">
              <div>
                <h3>Our mission</h3>
                <p>{setting(settings, "mission")}</p>
              </div>
              <div>
                <h3>Our vision</h3>
                <p>{setting(settings, "vision")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {flag(settings, "show_format") && (
        <section className="section section-panel">
          <div className="wrap competition-layout">
            <div className="competition-heading">
              <h2>The competitive format</h2>
              <p>
                Four players. A draft before every series. First to four wins.
              </p>
              <Link href="/format" className="btn btn-ghost">
                Full format
              </Link>
              <dl className="format-summary">
                <div>
                  <dt>Roster</dt>
                  <dd>4 starters, up to 3 substitutes</dd>
                </div>
                <div>
                  <dt>Series</dt>
                  <dd>Best of seven</dd>
                </div>
                <div>
                  <dt>Preparation</dt>
                  <dd>Pick / ban, captains and transfer windows</dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="sub-title">The kit pool</h3>
              <ul className="kit-grid">
                {kits.map((kit, i) => (
                  <KitCard key={kit.id} kit={kit} index={i} />
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap broadcast-specimen">
            <Scoreboard kits={kits} />
          </div>
        </section>
      )}
      {flag(settings, "show_season") && season && (
        <section className="section season-section">
          <div className="wrap season-feature">
            <div>
              <h2>{season.title}</h2>
              <p className="lede">{season.summary}</p>
              <Link href="/seasons" className="btn">
                Season details
              </Link>
            </div>
            <dl className="season-facts">
              {[
                ["Status", str(season, "status")],
                ["Dates", str(season, "dates")],
                ["Teams", str(season, "teams")],
                ["Qualification", str(season, "qualification")],
                ["Prize pool", str(season, "prize_pool")],
              ]
                .filter(([, v]) => v)
                .map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
            </dl>
          </div>
        </section>
      )}
      <section className="section section-panel">
        <div className="wrap">
          <h2>Players and teams</h2>
          <div className="join-grid">
            <Link
              href="/teams?form=player_interest#register"
              className="join-card"
            >
              <h3>Players</h3>
              <p>
                Free agents and rostered players can email league operations
                about participating. We plan to help free agents find teams
                before qualifiers.
              </p>
              <span className="join-cta">Player interest</span>
            </Link>
            <Link
              href="/teams?form=team_interest#register"
              className="join-card"
            >
              <h3>Teams</h3>
              <p>
                Captains can email their roster’s interest in Season 1
                qualifiers. Rosters are four starters plus up to three subs.
              </p>
              <span className="join-cta">Team interest</span>
            </Link>
            <Link href="/contact?type=organisation" className="join-card">
              <h3>Organisations</h3>
              <p>
                Esports organisations interested in fielding or acquiring a
                roster can start a conversation with league operations.
              </p>
              <span className="join-cta">Organisation inquiry</span>
            </Link>
          </div>
        </div>
      </section>
      {flag(settings, "show_news") && (
        <section className="section">
          <div className="wrap news-layout">
            <div>
              <h2>League announcements</h2>
              <Link href="/news">All announcements</Link>
            </div>
            <div className="news-grid">
              {news.map((post) => (
                <NewsCard key={post.id} entry={post} />
              ))}
            </div>
          </div>
        </section>
      )}
      {flag(settings, "show_partners") && (
        <section className="section partnership-section">
          <div className="wrap partner-cta">
            <h2>
              {partners.length ? "Our partners" : "Become a founding partner."}
            </h2>
            <div>
              <p>
                {partners.length
                  ? partners.map((p) => p.title).join(", ")
                  : "No partners have been announced yet. League, season and prize-pool partnerships are open for discussion."}
              </p>
              <Link href="/partners" className="btn">
                Partnership opportunities
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
