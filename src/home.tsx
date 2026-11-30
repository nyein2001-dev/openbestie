import { Icon, type IconName } from "./icons";
import {
  heroClip,
  type PreviewView,
  previewAsset,
  previewBestie,
  previewScenes,
  previewWidths,
  signatureTint,
  viewAlt,
  viewSrc,
} from "./preview";
import type { Character, Offer } from "./store";
import { offerText } from "./store";

const mediaPath = (key?: string) => `/media/${key}`;
const packIcons = [
  ["images", "3 views"],
  ["chat_text", "2 prompts"],
  ["book_open", "1 guide"],
  ["seal_check", "1 license"],
] as const satisfies readonly (readonly [IconName, string])[];
const views = ["front", "side", "back"] as const;

function Cutout({
  view,
  priority = false,
  decorative = false,
  sizes = "120px",
}: {
  view: PreviewView;
  priority?: boolean;
  decorative?: boolean;
  sizes?: string;
}) {
  const label = view === "front" ? "Front" : view === "side" ? "Side" : "Back";
  const set = (ext: "avif" | "webp") =>
    previewWidths.map((width) => `${viewSrc(view, width, ext)} ${width}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcset={set("avif")} sizes={sizes} />
      <source type="image/webp" srcset={set("webp")} sizes={sizes} />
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
  mode = "proof",
  captions = "/preview/silent.vtt",
}: {
  label: string;
  poster: string;
  mp4: string;
  webm?: string;
  mode?: "hero" | "proof" | "story" | "manual";
  captions?: string;
}) {
  return (
    <div class="clip">
      {mode === "proof" && (
        <img
          class="clip-poster"
          src={poster}
          width="720"
          height="1280"
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
      <video
        data-playback={mode}
        data-poster={mode === "proof" ? poster : undefined}
        poster={mode === "proof" ? undefined : poster}
        preload="none"
        muted
        loop={mode === "hero"}
        playsinline
        width="720"
        height="1280"
        tabindex={mode === "manual" ? 0 : undefined}
        aria-label={label}
      >
        {(mode === "hero" || mode === "story") && (
          <>
            <source src={heroClip.smallMp4} type="video/mp4" media="(max-width: 639px)" />
            <source src={heroClip.smallWebm} type="video/webm" media="(max-width: 639px)" />
          </>
        )}
        <source src={mp4} type={mp4.endsWith(".webm") ? "video/webm" : "video/mp4"} />
        {webm && <source src={webm} type="video/webm" />}
        {captions && <track kind="captions" label="English" srclang="en" src={captions} />}
      </video>
      {mode !== "story" && (
        <button class="clip-control" type="button" aria-label={`Play: ${label}`} hidden>
          <Icon name="play" />
          <Icon name="pause" />
        </button>
      )}
    </div>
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
    <div class="ghost-slot" aria-hidden="true">
      {testing && <p class="chip">In testing</p>}
      <div class="ghost">
        <img src={previewAsset("ghost.svg")} alt="" width="960" height="1200" />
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

const viewTips = [
  ["Front", "Full-body front reference."],
  ["Side", "Full-body side reference."],
  ["Back", "Full-body back reference."],
] as const;

function References({ feature }: { feature?: Character }) {
  const shots = [feature?.details.shot1, feature?.details.shot2, feature?.details.crop];
  return views.map((view, index) => <Reference view={view} shot={shots[index]} />);
}

function Reference({ view, shot }: { view: PreviewView; shot?: string }) {
  return shot ? (
    <img src={mediaPath(shot)} alt="" width="640" height="360" loading="lazy" />
  ) : (
    <Cutout view={view} decorative />
  );
}

function PromptChip() {
  return (
    <span class="prompt-chip" aria-hidden="true">
      <span class="shimmer" />
    </span>
  );
}

function PackVisual({ feature }: { feature?: Character }) {
  const shots = [feature?.details.shot1, feature?.details.shot2, feature?.details.crop];
  return (
    <div class="explode">
      {viewTips.map(([label, tip], index) => (
        <button type="button" class="pack-item pack-view" aria-describedby={`pack-tip-${label}`}>
          <span class="pack-art cutout" aria-hidden="true">
            <Reference view={views[index]} shot={shots[index]} />
          </span>
          <span>{label}</span>
          <span class="tip" id={`pack-tip-${label}`} role="tooltip">
            {tip}
          </span>
        </button>
      ))}
      <div class="pack-item pack-prompts">
        <div class="prompt-pair">
          {[1, 2].map((number) => (
            <button
              type="button"
              aria-label={`Prompt ${number}`}
              aria-describedby={`pack-tip-prompt-${number}`}
            >
              <PromptChip />
              <span
                class="tip"
                id={`pack-tip-prompt-${number}`}
                role="tooltip"
              >{`Shot prompt ${number} is in the ZIP.`}</span>
            </button>
          ))}
        </div>
        <span>2 prompts</span>
      </div>
      {(
        [
          ["book_open", "Guide", "Shows where to upload each view."],
          ["seal_check", "License", "Covers commercial use of finished videos."],
        ] as const
      ).map(([icon, label, tip]) => (
        <button type="button" class="pack-item" aria-describedby={`pack-tip-${label}`}>
          <span class="pack-art">
            <Icon name={icon} />
          </span>
          <span>{label}</span>
          <span class="tip" id={`pack-tip-${label}`} role="tooltip">
            {tip}
          </span>
        </button>
      ))}
      <details class="pack-zip" open>
        <summary class="zip-tile" aria-describedby="pack-tip-zip">
          <Icon name="archive" /> ZIP
        </summary>
        <span class="tip" id="pack-tip-zip" role="tooltip">
          Opens to show the pack contents.
        </span>
      </details>
    </div>
  );
}

function Story({ feature }: { feature?: Character }) {
  const poster = feature ? mediaPath(feature.details.shot1) : heroClip.poster;
  const scenes = feature
    ? [feature.details.shot1, feature.details.shot2, feature.details.crop].filter(Boolean).map(mediaPath)
    : previewScenes.map((scene) => scene.poster);
  return (
    <section id="how-it-works" class="band story" aria-labelledby="how-title">
      <div class="wrap">
        <div class="section-head">
          <h2 id="how-title">From pack to video</h2>
          <button type="button" class="story-control" hidden>
            Play
          </button>
        </div>
        <div class="story-stage">
          <div class="story-step">
            <h3 class="beat">Pick</h3>
            <div class="zone zone-pack" aria-hidden="true">
              <div class="cone" />
              <div class="floor" />
              <div class="deal">
                <div class="mini-views cutout">
                  <References feature={feature} />
                </div>
                <div class="extras">
                  <PromptChip />
                  <PromptChip />
                  <span class="booklet">
                    <Icon name="book_open" />
                  </span>
                  <span class="stamp">
                    <Icon name="seal_check" />
                  </span>
                </div>
              </div>
              <span class="zip-tile">
                <Icon name="archive" /> ZIP
              </span>
            </div>
          </div>
          <div class="story-step">
            <h3 class="beat">Unzip</h3>
            <div class="zone zone-download" aria-hidden="true">
              <svg class="route route-h" viewBox="0 0 160 80" aria-hidden="true">
                <path d="M8 58 C50 58 90 18 152 22" />
              </svg>
              <svg class="route route-v" viewBox="0 0 80 160" aria-hidden="true">
                <path d="M40 8 C40 50 18 90 40 152" />
              </svg>
              <span class="zip-tile zip-travel">
                <Icon name="archive" /> ZIP
              </span>
            </div>
          </div>
          <div class="story-step">
            <h3 class="beat">Upload</h3>
            <div class="zone zone-tool" aria-hidden="true">
              <span class="tool-bar">Video tool</span>
              <div class="slots cutout">
                {References({ feature }).map((reference) => (
                  <div class="slot">
                    {reference}
                    <span class="slot-check">
                      <Icon name="seal_check" />
                    </span>
                  </div>
                ))}
              </div>
              <span class="prompt-bar">
                <PromptChip />
                <span class="prompt-lines" />
              </span>
              <span class="gen">Generate</span>
            </div>
          </div>
          <div class="story-step">
            <h3 class="beat">Generate</h3>
            <div class="zone zone-result" aria-hidden="true">
              <div class="phone still">
                <img src={poster} alt="" width="720" height="1280" loading="lazy" />
                {!feature && (
                  <Clip
                    label="Story preview"
                    mode="story"
                    poster={poster}
                    mp4={heroClip.mp4}
                    webm={heroClip.webm}
                  />
                )}
              </div>
              <div class="thumbs">
                {scenes.map((src, index) => (
                  <div class="scene-pair">
                    <Reference view={views[index]} shot={feature ? src : undefined} />
                    <span class="scene-link" />
                    <img src={src} width="720" height="1280" alt="" loading="lazy" />
                  </div>
                ))}
              </div>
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
    "The nonexclusive license permits commercial use of finished videos and prohibits resale or redistribution of source files.",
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
  catalog,
  offer,
  catalogError = false,
}: {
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
          <p class="micro">Character packs for AI video</p>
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
                <Clip
                  label="Two-shot demonstration"
                  mode="manual"
                  poster={mediaPath(feature.details.shot1)}
                  mp4={mediaPath(feature.details.clip)}
                  captions={feature.details.captions ? mediaPath(feature.details.captions) : ""}
                />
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
            <div class="fan cutout">
              <div class="fan-card fan-side">
                <Cutout view="side" sizes="(min-width: 1024px) 200px, 27vw" />
              </div>
              <div class="fan-card fan-front">
                <Cutout view="front" priority sizes="(min-width: 1024px) 200px, 27vw" />
              </div>
              <div class="fan-card fan-back">
                <Cutout view="back" sizes="(min-width: 1024px) 200px, 27vw" />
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
                mode="hero"
              />
            </figure>
            <p class="chip preview-chip">Preview</p>
          </div>
        )}
      </section>
      <div class="wrap">
        <Ribbon />
      </div>
      <section id="characters" class="band shelf" data-ambient>
        <div class="wrap">
          <h2 id="besties">Meet the Besties</h2>
          <Shelf catalog={catalog} offer={offer} catalogError={catalogError} />
        </div>
      </section>
      <section id="pack" class="band" aria-labelledby="pack-title" data-ambient>
        <div class="wrap">
          <h2 id="pack-title">Inside every pack</h2>
          <p class="micro">3 views · 2 prompts · Quick-start · License</p>
          <PackVisual feature={feature} />
          <p>Unzip, upload the references, and generate.</p>
          {feature && <a href={`/characters/${feature.slug}#pack-contents`}>See exact files and workflow</a>}
        </div>
      </section>
      <Story feature={feature} />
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
                    <span class="proof-label">
                      <span class="refs cutout" aria-hidden="true">
                        <References />
                        <Icon name="arrow_right" />
                      </span>
                      {scene.label}
                    </span>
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
