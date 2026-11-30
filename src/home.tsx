import { Icon, type IconName } from "./icons";
import {
  heroClip,
  type PreviewView,
  previewBestie,
  previewScenes,
  previewWidths,
  signatureTint,
  viewAlt,
  viewSrc,
} from "./preview";
import type { Character, Env, Offer } from "./store";
import { offerText } from "./store";

const mediaPath = (key?: string) => `/media/${key}`;
const packIcons = [
  ["images", "3 views"],
  ["chat_text", "2 prompts"],
  ["book_open", "1 guide"],
  ["seal_check", "1 license"],
] as const satisfies readonly (readonly [IconName, string])[];

function Cutout({
  view,
  priority = false,
  decorative = false,
}: {
  view: PreviewView;
  priority?: boolean;
  decorative?: boolean;
}) {
  const label = view === "front" ? "Front" : view === "side" ? "Side" : "Back";
  const set = (ext: "avif" | "webp") =>
    previewWidths.map((width) => `${viewSrc(view, width, ext)} ${width}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcset={set("avif")} sizes="(min-width: 1024px) 220px, 42vw" />
      <source type="image/webp" srcset={set("webp")} sizes="(min-width: 1024px) 220px, 42vw" />
      <img
        src={viewSrc(view, 720, "webp")}
        alt={decorative ? "" : viewAlt(label)}
        width="1200"
        height="1500"
        decoding="async"
        fetchpriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
      />
    </picture>
  );
}

function Clip({
  label,
  poster,
  mp4,
  webm,
  priority = false,
}: {
  label: string;
  poster: string;
  mp4: string;
  webm: string;
  priority?: boolean;
}) {
  return (
    <video
      poster={poster}
      preload="none"
      controls
      muted
      playsinline
      width="720"
      height="1280"
      fetchpriority={priority ? "high" : "auto"}
      aria-label={label}
    >
      <source src={mp4} type="video/mp4" />
      <source src={webm} type="video/webm" />
      <track kind="captions" label="English" srclang="en" src="/preview/silent.vtt" />
    </video>
  );
}

function Ribbon() {
  return (
    <ul class="ribbon">
      {packIcons.map(([name, label]) => (
        <li class="reveal">
          <Icon name={name} />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

function Ghost({ testing = false }: { testing?: boolean }) {
  return (
    <div class="ghost-slot">
      {testing && <p class="chip">In testing</p>}
      <div class="ghost" aria-hidden="true">
        <img src="/preview/ghost.svg" alt="" width="960" height="1200" />
      </div>
    </div>
  );
}

function BestieCard({
  character,
  offer,
  featured = false,
}: {
  character: Character;
  offer: Offer;
  featured?: boolean;
}) {
  const name = character.details.name || "Bestie";
  const tint = signatureTint(character.slug);
  return (
    <a
      class={`bestie-card tint-${tint}${featured ? " is-featured" : ""}`}
      href={`/characters/${character.slug}`}
    >
      <span class="art">
        {character.details.clip && (
          <span class="badge">
            <Icon name="play" /> Proof
          </span>
        )}
        <img
          src={mediaPath(character.details.shot1)}
          alt={character.details.shot1Alt ?? ""}
          width="640"
          height="360"
          loading="lazy"
        />
      </span>
      <span class="bestie-copy">
        <h3>{name}</h3>
        {character.details.role && <span class="role">{character.details.role}</span>}
        <span class="pack-row" aria-hidden="true">
          {packIcons.map(([icon]) => (
            <Icon name={icon} />
          ))}
        </span>
        <span class="price-pill">
          {offerText(character.price, offer)} <Icon name="arrow_right" />
        </span>
        <span class="card-link">Get to know {name}</span>
      </span>
    </a>
  );
}

function Shelf({
  catalog,
  offer,
  catalogError,
}: {
  catalog: Character[];
  offer: Offer;
  catalogError?: boolean;
}) {
  if (catalogError) {
    return (
      <div class="catalog-error">
        <p>Couldn't load Besties</p>
        <a class="button" href="/">
          Retry
        </a>
      </div>
    );
  }
  if (catalog.length === 0) {
    return (
      <>
        <p>First Besties arriving soon.</p>
        <div class="bestie-grid">
          <Ghost testing />
          <Ghost />
          <Ghost />
        </div>
        <a class="button primary" href="/feedback">
          Suggest a Bestie
        </a>
      </>
    );
  }
  if (catalog.length === 1) {
    return (
      <div class="bestie-grid spotlight">
        <BestieCard character={catalog[0]} offer={offer} featured />
      </div>
    );
  }
  return (
    <div class="bestie-grid">
      {catalog.map((character, index) => (
        <BestieCard character={character} offer={offer} featured={index === 0} />
      ))}
      {catalog.length === 2 && <Ghost />}
    </div>
  );
}

const packTips = [
  ["Front", "A separate full-body front reference."],
  ["Side", "The same character from the side."],
  ["Back", "The same character from behind."],
  ["Prompt", "A copyable shot prompt. The words stay in the ZIP."],
  ["Prompt", "A second shot prompt, also supplied in the ZIP."],
  ["Guide", "Where to upload each reference."],
  ["License", "Nonexclusive use of finished videos. No source resale."],
] as const;

function PackVisual({ feature }: { feature?: Character }) {
  const shots = feature
    ? [feature.details.shot1, feature.details.shot2, feature.details.crop].filter(Boolean)
    : [];
  return (
    <div class={`explode${feature ? "" : " has-preview"}`}>
      {packTips.slice(0, 6).map(([label, tip], index) => (
        <button type="button" class="pack-item" aria-describedby={`pack-tip-${index}`}>
          <span class="pack-art" aria-hidden="true">
            {!feature && index < 3 && (
              <Cutout view={(["front", "side", "back"] as const)[index]} decorative />
            )}
            {feature && shots[index] && index < 3 && (
              <img src={mediaPath(shots[index])} alt="" width="640" height="360" loading="lazy" />
            )}
            {index === 3 || index === 4 ? <span class="shimmer" /> : null}
            {index === 5 ? <Icon name="book_open" /> : null}
          </span>
          <span>{label}</span>
          <span class="tip" id={`pack-tip-${index}`} role="tooltip">
            {tip}
          </span>
        </button>
      ))}
      <button type="button" class="pack-item seal" aria-describedby="pack-tip-seal">
        <Icon name="seal_check" />
        <span>License</span>
        <span class="tip" id="pack-tip-seal" role="tooltip">
          {packTips[6][1]}
        </span>
      </button>
    </div>
  );
}

function Story({ poster }: { poster?: string }) {
  return (
    <section id="how-it-works" class="band story" aria-labelledby="how-title">
      <div class="wrap">
        <div class="section-head">
          <h2 id="how-title">From pack to video</h2>
          <button type="button" class="story-control" aria-pressed="false">
            Play
          </button>
        </div>
        <ol class="beats">
          <li>Pick</li>
          <li>Unzip</li>
          <li>Upload</li>
          <li>Generate</li>
        </ol>
        <div class="story-stage">
          <div class="zone zone-pack" aria-hidden="true">
            <div class="cone" />
            <div class="floor" />
            <div class="deal">
              <span class="mini" />
              <span class="mini" />
              <span class="mini" />
              <span class="chip-bar" />
              <span class="chip-bar" />
              <span class="booklet" />
              <span class="stamp" />
            </div>
            <span class="zip-tile">ZIP</span>
          </div>
          <svg class="route route-h" viewBox="0 0 160 80" aria-hidden="true">
            <path d="M8 58 C50 58 90 18 152 22" />
          </svg>
          <svg class="route route-v" viewBox="0 0 80 160" aria-hidden="true">
            <path d="M40 8 C40 50 18 90 40 152" />
          </svg>
          <div class="zone zone-tool" aria-hidden="true">
            <div class="tool-window">
              <span class="tool-bar">Video tool</span>
              <span class="slots">
                <i />
                <i />
                <i />
              </span>
              <span class="prompt-bar">
                <b />
              </span>
              <span class="gen">Generate</span>
            </div>
          </div>
          <div class="zone zone-result">
            <figure class="phone still">
              {poster ? (
                <img src={poster} alt="" width="720" height="1280" loading="lazy" />
              ) : (
                <span class="still-fallback" />
              )}
            </figure>
            <div class="thumbs" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
        <p class="micro">The Pack Becomes a Video</p>
      </div>
    </section>
  );
}

const trust = [
  [
    "briefcase",
    "Commercial use",
    "The nonexclusive license permits commercial use of finished videos and restricts resale or redistribution of source files.",
    "/license",
    "Read the license",
  ],
  [
    "arrow_counter_clockwise",
    "14-day refund",
    "Request a full refund within 14 calendar days of purchase.",
    "/refunds",
    "Read the refund policy",
  ],
  [
    "lightning",
    "Paid Kling plan needed",
    "Use an eligible paid Kling AI plan and your own generation credits.",
    "/license",
    "Read the license",
  ],
  ["warning", "Results vary", "Generation results can vary.", "/license", "Read the license"],
  [
    "lock_key",
    "Secure checkout",
    "Gumroad processes payments and delivers the files.",
    "/help",
    "Contact support",
  ],
] as const;

export function Home({
  env,
  catalog,
  offer,
  catalogError = false,
}: {
  env: Env;
  catalog: Character[];
  offer: Offer;
  catalogError?: boolean;
}) {
  const feature = catalogError ? undefined : catalog[0];
  const proofTag = previewBestie.isPreview ? "Concept preview" : "Made with the pack";
  return (
    <>
      <section class="hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="micro float">Character packs for AI video</p>
          <h1 id="home-title">Meet your next main character.</h1>
          {feature ? (
            <>
              <p class="lede">
                See {feature.details.name} in two AI video shots. Get the character references and prompts
                used to make them.
              </p>
              <div class="actions">
                <a class="button primary" href={`/characters/${feature.slug}`}>
                  Get to know {feature.details.name} <Icon name="arrow_right" />
                </a>
                <a href="#characters">Meet the Besties</a>
              </div>
              <p class="price-line">{offerText(feature.price, offer)}</p>
            </>
          ) : (
            <>
              <p class="lede">
                Open Bestie makes downloadable character packs for AI video creators. The first Besties are
                being tested.
              </p>
              <div class="actions">
                <a class="button primary" href="/feedback">
                  Share feedback
                </a>
              </div>
            </>
          )}
        </div>
        {feature ? (
          <div class="stage stage-live">
            <div class="floor" aria-hidden="true" />
            <div class="fan">
              <figure>
                <img
                  src={mediaPath(feature.details.shot1)}
                  alt={feature.details.shot1Alt ?? ""}
                  width="640"
                  height="360"
                  fetchpriority="high"
                />
                <figcaption>Shot 1 {feature.details.setting1}</figcaption>
              </figure>
              <figure>
                <img
                  src={mediaPath(feature.details.shot2)}
                  alt={feature.details.shot2Alt ?? ""}
                  width="640"
                  height="360"
                />
                <figcaption>Shot 2 {feature.details.setting2}</figcaption>
              </figure>
            </div>
            {feature.details.clip && (
              <details class="play-proof phone">
                <summary>Play the two-shot clip</summary>
                <video
                  aria-label="Two-shot demonstration"
                  controls
                  muted
                  playsinline
                  preload="none"
                  width="640"
                  height="360"
                  poster={mediaPath(feature.details.shot1)}
                  src={mediaPath(feature.details.clip)}
                >
                  {feature.details.captions && (
                    <track
                      kind="captions"
                      label="English"
                      srclang="en"
                      src={mediaPath(feature.details.captions)}
                    />
                  )}
                </video>
                {feature.details.clipDescription && <p>{feature.details.clipDescription}</p>}
                <p class="proof-meta">
                  Generated with Kling AI · {feature.details.model} · {feature.details.mode} ·{" "}
                  {feature.details.plan} · {feature.details.tested}
                </p>
                {feature.details.drift && (
                  <p class="proof-drift">
                    <strong>Visible drift.</strong> {feature.details.drift}
                  </p>
                )}
              </details>
            )}
          </div>
        ) : (
          <div class="stage">
            <div class="floor" aria-hidden="true" />
            <div class="fan">
              <div class="fan-card fan-side">
                <Cutout view="side" />
              </div>
              <div class="fan-card fan-front">
                <Cutout view="front" priority />
              </div>
              <div class="fan-card fan-back">
                <Cutout view="back" />
              </div>
            </div>
            <svg class="connector" viewBox="0 0 280 160" aria-hidden="true">
              <path d="M24 36 C90 36 150 110 248 128" />
              <circle r="4" />
            </svg>
            <figure class="phone">
              <Clip
                label={`Concept preview of ${previewBestie.name}`}
                poster={heroClip.poster}
                mp4={heroClip.mp4}
                webm={heroClip.webm}
                priority
              />
            </figure>
            <p class="chip preview-chip">Preview</p>
          </div>
        )}
      </section>
      <div class="wrap">
        <Ribbon />
      </div>
      <section id="characters" class="band shelf">
        <div class="wrap">
          <h2 id="besties">Meet the Besties</h2>
          <Shelf catalog={catalog} offer={offer} catalogError={catalogError} />
        </div>
      </section>
      <section id="pack" class="band" aria-labelledby="pack-title">
        <div class="wrap">
          <h2 id="pack-title">Inside every pack</h2>
          <p class="micro">3 views · 2 prompts · Quick-start · License</p>
          <PackVisual feature={feature} />
          <p>
            Unzip the pack, upload the references where the guide specifies, then generate with one of the
            supplied prompts. You supply your own eligible Kling AI account and generation credits. Public
            proof stays on the store. The download contains the reference files and instructions.
          </p>
          {feature && <a href={`/characters/${feature.slug}#pack-contents`}>See exact files and workflow</a>}
        </div>
      </section>
      <Story poster={feature ? undefined : heroClip.poster} />
      <section id="proof" class="band" aria-labelledby="proof-title">
        <div class="wrap">
          <div class="section-head">
            <h2 id="proof-title">Proof, in motion</h2>
            <p class="chip">Results vary</p>
          </div>
          {feature ? (
            <>
              {feature.details.clip && <p class="chip">Made with the pack</p>}
              <div class="shots">
                {([1, 2] as const).map((n) => (
                  <figure>
                    <img
                      src={mediaPath(feature.details[`shot${n}`])}
                      alt={feature.details[`shot${n}Alt`] ?? ""}
                      width="640"
                      height="360"
                      loading="lazy"
                    />
                    <figcaption>
                      Shot {n} {feature.details[`setting${n}`]}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p class="proof-meta">
                Generated with Kling AI · {feature.details.model} · {feature.details.mode} ·{" "}
                {feature.details.plan} · {feature.details.tested}
              </p>
            </>
          ) : (
            <div class="proof-row">
              {previewScenes.map((scene) => (
                <figure class="proof-card">
                  <div class="phone">
                    <Clip
                      label={`Concept preview, ${scene.label}`}
                      poster={scene.poster}
                      mp4={scene.mp4}
                      webm={scene.webm}
                    />
                  </div>
                  <figcaption>
                    <span class="refs" aria-hidden="true">
                      <img
                        src={viewSrc("front", 480, "webp")}
                        alt=""
                        width="480"
                        height="600"
                        loading="lazy"
                      />
                      <Icon name="arrow_right" />
                    </span>
                    {scene.label}
                    <span class="chip">{proofTag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
      <section id="trust" class="band" aria-labelledby="trust-title">
        <div class="wrap">
          <h2 id="trust-title">Buy with confidence</h2>
          <div class="trust-grid">
            {trust.map(([icon, label, sentence, href, link]) => (
              <details class="trust-tile">
                <summary>
                  <Icon name={icon} />
                  {label}
                </summary>
                <p>
                  {sentence} <a href={href}>{link}</a>
                  {env.SELLER_NAME && label === "Secure checkout"
                    ? ` Original packs by ${env.SELLER_NAME}.`
                    : ""}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section class="band close" aria-labelledby="close-title">
        <div class="wrap">
          <h2 id="close-title">Cast your first Bestie</h2>
          <a class="button primary" href={feature ? "#characters" : "/feedback"}>
            {feature ? "Browse Besties" : "Share feedback"}
          </a>
        </div>
      </section>
    </>
  );
}
