# Frontend Route Structure (Next.js/React Router)

```
/                     # Home feed (Following + For You toggle)
/login               # Login page
/register            # Registration page
/profile/:username   # User profile
/posts/:id           # Single post view
/compose             # Create new post
/messages            # DM inbox
/messages/:id        # DM conversation
/search?q=term       # Search results
/notifications       # Notifications
/bookmarks           # User's bookmarks
/settings            # User settings
/settings/privacy    # Privacy settings
/settings/theme      # Theme preferences
```

## Route Guards
- `/login`, `/register`: Redirect if authenticated
- Protected routes: Require authentication
- `/profile/:username`: Public if user allows, private otherwise