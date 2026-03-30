# ConnectSphere - Social Media Platform Specification

## Platform Overview

**Working Title:** ConnectSphere  
**Philosophy:** Clean, fast UI inspired by early Twitter and modern Threads. Focus on text, images, and short videos. Chronological feed by default with optional algorithmic "For You". No heavy gamification. Users own their content and connections.

## Suggested Platform Names

1. **EchoLink** - Evokes connection and resonance, short and memorable.
2. **PulseNet** - Suggests vitality and network, implies real-time interaction.
3. **VibeSphere** - Combines atmosphere (sphere) with social vibe, modern feel.

## Core Entities & CRUD Permissions

1. **User**
   - CRUD: Full for own profile, others: Read + Block/Mute/Report
   - Fields: username, display_name, bio, avatar_url, header_url, location, joined_at, website_url

2. **Post**
   - CRUD: Create/Read/Update(mine)/Delete(mine)
   - Others: Quote/Reply/Repost/Like/Bookmark
   - Supports: text (≤500 chars), images (1-4), video (≤180s), poll, link_preview
   - Visibility: public/followers_only/unlisted

3. **Comment/Reply**
   - Nested replies (max depth 6-8)
   - CRUD: Own + thread moderation for post author

4. **Follow/Follower**
   - Create/Delete (follow/unfollow)
   - Private by default

5. **Like/Heart**
   - Create/Delete (only owner)

6. **Repost/Quote**
   - Create (repost or quote-post)
   - Delete (only own)

7. **Bookmark**
   - Create/Delete/List (private, only owner)

8. **Mute/Block**
   - Create/Delete
   - Mute: Hide content silently
   - Block: Mutual invisibility + no interaction

## Additional Features

- **Feeds:** Following (chronological), For You (optional, engagement-based)
- **Search:** Users + Posts
- **Notifications:** Like, reply, repost, quote, follower, mention
- **Direct Messages:** 1-on-1 and groups (max 10)
- **Themes:** Dark mode + system theme
- **Responsive:** Mobile-first
- **Content Warnings:** Sensitive content flags

## Phase 2 Ideas

- Circles/Lists
- Pinned posts
- Post scheduling
- Monetization (tips, subscriptions)

## North Star

**"Empower users to build genuine connections through authentic, chronological conversations without algorithmic manipulation or gamified distractions."**

This guides every feature: prioritize real interactions, user control, and simplicity over engagement metrics.