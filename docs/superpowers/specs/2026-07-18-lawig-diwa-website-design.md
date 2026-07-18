# Lawig Diwa Website Design Spec

Date: 2026-07-18  
Status: Draft for user review  
Client context: Lawig Diwa Inc., led publicly by Kublai Millan, wants a website that reflects its active Facebook presence while standing as a durable home for Lawig Diwa, Mindanao Art, artists, programs, and public-facing activity.

## Product Intent

The site should feel like entering an active Mindanao art event: energetic, current, visual, public, and artist-centered. It should not frame Mindanao art as a static tribal/ethnic display. The tone and visual system should present Mindanao artists as contemporary, skilled, inventive, and culturally grounded creators.

The site must solve two needs at once:

- Keep Lawig Diwa's website current by automatically syncing content from its active Facebook Page.
- Transform approved Facebook activity into a searchable, durable living gallery of stories, artists, events, programs, and Mindanao Art Fair history.

## Primary Audience

The first version is optimized for the general public and art viewers.

The first 10-second impression should be:

> There is an active community here, and I can attend, follow, or discover what is happening.

Secondary audiences:

- Artists and galleries looking for opportunities.
- Collectors, sponsors, and partners checking credibility and activity.
- Lawig Diwa staff maintaining a public archive with minimal extra work.

## Recommended Approach

Use Approach 2: Living Gallery With Facebook Intake.

Facebook remains the fast daily publishing channel. The website becomes Lawig Diwa's owned public home, where Facebook posts are automatically ingested, reviewed, categorized, and selectively elevated into curated content.

This avoids reducing the site to a Facebook mirror while still honoring the client requirement that Facebook activity also appears on the website.

## Content Flow

1. Lawig Diwa publishes a post on Facebook.
2. The website automatically syncs the Facebook post into an internal queue.
3. Staff review the synced post.
4. Approved posts appear in the public "Recent from Facebook" section.
5. Staff can categorize approved posts as events, workshops, announcements, artist features, program updates, media, or community work.
6. Selected posts can later be converted or associated with curated pages such as Stories, Mindanao Art yearly pages, artist profiles, or program pages.

For v1, the approval workflow should be simple:

- Approve.
- Hide.
- Categorize.
- Add optional title.
- Add optional summary.
- Connect to artist, event, program, or Mindanao Art edition.

The data model should preserve an upgrade path to a richer editorial CMS later.

## Site Map

### Home

Purpose: create immediate momentum and show that Lawig Diwa is active.

Sections:

- Full-bleed hero using a real event/artwork/activity image.
- "Happening Now" feed from approved recent Facebook posts.
- Featured Mindanao Art Fair edition.
- Featured artists and artwork cards.
- Upcoming events or latest public activities.
- Short Lawig Diwa positioning statement focused on action and creative momentum.

The homepage should avoid long institutional copy. It should show what Lawig Diwa does through images, activity, artists, and events.

### Recent from Facebook

Purpose: satisfy the automatic cross-posting requirement while keeping editorial control.

Behavior:

- Shows approved synced posts only.
- Each item links back to the original Facebook post.
- Posts can be filtered by category.
- Media should be shown prominently.
- Post text should be preserved, but optional titles/summaries can make cards easier to scan.

Filters:

- Events.
- Workshops.
- Artist features.
- Announcements.
- Media.
- Community work.

### Mindanao Art Fair

Purpose: present Mindanao Art as Lawig Diwa's flagship public platform.

Sections:

- Overview of Mindanao Art.
- Latest/current edition.
- Yearly archive.
- Participating artists/galleries when available.
- Related stories, posts, highlights, press, and partners.

The yearly archive should start with known editions from 2019 onward and allow new editions to be added without structural changes.

### Mindanao Art Year Page

Use a hybrid structure: visual recap first, structured archive underneath.

Top section:

- Large visual header.
- Year, theme, venue, and dates.
- Short energetic summary.

Visual recap:

- Photo grid.
- Artwork cards.
- Embedded or linked event moments.
- Related approved Facebook posts.

Structured archive:

- Theme.
- Dates.
- Venue.
- Galleries or groups.
- Artists.
- Partners and sponsors.
- Press links.
- Awards or recognition.
- Recap notes.

### Artists

Purpose: let visitors discover artists beyond a single Facebook post or event recap.

Directory:

- Search.
- Filter by region/location.
- Filter by medium.
- Filter by program/event participation.

Artist profile:

- Name.
- Location/region.
- Mediums.
- Short bio.
- Selected artwork cards.
- Related stories/events/programs.
- Social or contact links if approved.

Profiles should be lightweight in v1, not a full artist CRM.

### Stories

Purpose: publish curated content beyond raw Facebook posts.

Content types:

- Event recaps.
- Artist spotlights.
- Program updates.
- Behind-the-scenes process.
- Community/project documentation.

Stories can originate from approved Facebook posts, but should feel more intentional and readable than a social feed.

### Programs

Purpose: show Lawig Diwa's work beyond the annual fair.

Initial program pages:

- Lunang.
- Daro.
- Shared Service Facility / MindaNEXT.
- Workshops and community engagements.

Each page should lead with images and outputs, then explain the program through concise context.

### Gallery

Purpose: create the feeling of looking at Mindanao art.

Scope:

- Visual browsing of artwork cards and activity photos.
- Artwork cards show image, title if available, artist, medium if available, source/event, and inquiry/contact action.
- Clicking a card opens a lightbox, not a full artwork detail page.

No ecommerce in v1.

### About Lawig Diwa

Purpose: establish credibility without making the site feel bureaucratic.

Sections:

- Short mission.
- Timeline.
- Team and leadership.
- Partners.
- Recognitions.
- Press mentions.

### Contact

Purpose: route public interest clearly.

Inquiry paths:

- General inquiry.
- Artist/gallerist inquiry.
- Partner/sponsor inquiry.
- Facebook as the fastest active public channel.

## Visual Direction

Primary direction: festival/event energy.

The website should feel active: openings, crowds, installations, workshops, artist booths, public participation, and artists at work. It should show movement and current activity without becoming cluttered.

Design qualities:

- Image-forward.
- Bold hierarchy.
- Strong event rhythm.
- Contemporary, not folkloric.
- Energetic but organized.
- Public-facing and approachable.
- More like an active art fair than a quiet museum archive.

Avoid:

- Generic corporate nonprofit styling.
- Overly beige, muted, or sterile palettes.
- Decorative "tribal" motifs used as surface treatment.
- Explaining Mindanao art as exotic, ancient, or primitive.
- Making Facebook posts the entire identity of the website.

## Voice and Content Style

Use a bold event-style voice with warm human captions.

Headline examples:

- Mindanao Art Opens the Floor.
- Artists Take Over SM Lanang.
- From Studio to Public Space.
- New Works, New Conversations.
- The Fair Is Moving.

Caption style:

- Say who was there.
- Say where it happened.
- Say what was made or shown.
- Say why it matters in plain language.

Positioning principle:

Mindanao art should be presented as contemporary creative production shaped by place, community, skill, experimentation, and public presence.

## Admin Requirements

V1 admin features:

- Facebook sync status.
- Synced post approval queue.
- Approve or hide synced posts.
- Categorize posts.
- Add optional title and summary.
- Attach post to artist, event, program, or Mindanao Art edition.
- Create manual fallback posts if Facebook sync is unavailable.

Admin should be fast and low-friction. The default workflow should take seconds per post.

## Data Model

### FacebookPost

- Facebook post ID.
- Facebook post URL.
- Original text.
- Media attachments.
- Published date.
- Synced date.
- Approval status.
- Category.
- Optional title.
- Optional summary.
- Related artists.
- Related events.
- Related programs.
- Related Mindanao Art edition.

### Artist

- Canonical name.
- Aliases.
- Region/location.
- Mediums.
- Short bio.
- Profile image.
- Selected artwork cards.
- Related posts/stories/events.
- Approved social/contact links.

### ArtworkCard

- Image.
- Title if available.
- Artist.
- Medium if available.
- Year if available.
- Source event/program/post.
- Permission/source status.
- Inquiry/contact target.

### Event

- Title.
- Date range.
- Venue.
- Description.
- Related posts.
- Related artists.
- Related artwork cards.
- Partners.

### MindanaoArtEdition

- Year.
- Theme.
- Dates.
- Venue.
- Summary.
- Hero image.
- Galleries/groups.
- Artists.
- Partners.
- Press links.
- Related posts.
- Artwork/photo cards.
- Awards/recognition.

### Program

- Name.
- Description.
- Locations.
- Participants.
- Mentors.
- Outputs.
- Related posts/stories/artists.

## Technical Notes

Facebook sync should be built through official Meta/Facebook APIs where possible. The implementation must account for:

- Page access permissions.
- Token expiration.
- API rate limits.
- Missing or changed media fields.
- Deleted or edited Facebook posts.
- Manual fallback creation.

The public site must never depend on live Facebook rendering for core page load. Synced content should be stored locally in the website database or CMS after ingestion, then served from the site's own backend.

## Non-Goals for V1

- No ecommerce.
- No cart.
- No checkout.
- No payment processing.
- No artwork pricing workflow unless Lawig Diwa explicitly requests it later.
- No full artwork detail pages.
- No advanced artist CRM.
- No public user accounts.
- No comments or social-network features.
- No unapproved Facebook posts on the public website.

## Risks and Safeguards

Facebook API risk:

- Meta permissions may be slow to approve or may change.
- Safeguard: include manual fallback content creation and visible sync status.

Archive quality risk:

- Automatically imported posts can be inconsistent in tone, spelling, and metadata.
- Safeguard: approval queue, category tagging, optional title/summary, and edit path.

Cultural representation risk:

- Some content may involve indigenous communities, marginalized groups, PDLs, youth, or conflict/disaster memory.
- Safeguard: include permission/source status fields and avoid publishing sensitive content without review.

Content workload risk:

- Full artist and artwork archives can become too heavy for launch.
- Safeguard: lightweight artist profiles and artwork cards only in v1.

## Success Criteria

The v1 website is successful if:

- A public visitor immediately sees that Lawig Diwa is active.
- Recent Facebook activity appears on the site after approval.
- Mindanao Art has a dedicated flagship section with yearly archive structure.
- Artists have a dedicated directory and lightweight profiles.
- The site feels visual, current, and event-driven.
- Staff can approve and categorize synced posts quickly.
- The site can later grow into a fuller archive without rebuilding the foundation.

## Open Questions Before Implementation Planning

- Which Facebook Page is the canonical source for syncing?
- Does Lawig Diwa already have Meta Business access and admin permissions for that Page?
- What CMS/admin stack is preferred, if any?
- What existing image and event archives are available for launch?
- Who will approve synced posts and artist profile content?
- What domain, hosting, and deployment constraints exist?
- Should the first launch include only current/recent content, or should it backfill Mindanao Art 2019 onward?
