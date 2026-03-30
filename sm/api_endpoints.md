# ConnectSphere API Endpoints

## Authentication
- **POST /auth/login** - Authenticated users
  - Body: { email, password }
  - Response: { token, user }
- **POST /auth/register** - Anyone
  - Body: { username, email, password, display_name }
  - Response: { token, user }
- **POST /auth/logout** - Authenticated users
  - Response: { success: true }

## Users
- **GET /users/:id** - Anyone (public profiles)
  - Response: { user: {...}, posts: [...], followers_count, following_count }
- **PUT /users/me** - Own user
  - Body: { display_name, bio, avatar_url, ... }
  - Response: { user }
- **GET /users/search?q=term** - Authenticated users
  - Response: { users: [...] }

## Posts
- **GET /posts** - Authenticated users (feed)
  - Query: ?feed=following|for_you&page=1
  - Response: { posts: [...], pagination }
- **POST /posts** - Authenticated users
  - Body: { content, media_urls, video_url, poll_options, visibility, is_sensitive }
  - Response: { post }
- **GET /posts/:id** - Anyone (if public)
  - Response: { post, comments: [...] }
- **PUT /posts/:id** - Post owner
  - Body: { content, ... }
  - Response: { post }
- **DELETE /posts/:id** - Post owner
  - Response: { success: true }
- **GET /posts/search?q=term** - Authenticated users
  - Response: { posts: [...] }

## Comments
- **POST /posts/:postId/comments** - Authenticated users
  - Body: { content, parent_comment_id? }
  - Response: { comment }
- **GET /comments/:id** - Anyone (if post public)
  - Response: { comment, replies: [...] }
- **PUT /comments/:id** - Comment owner or post author
  - Body: { content }
  - Response: { comment }
- **DELETE /comments/:id** - Comment owner or post author
  - Response: { success: true }

## Interactions
- **POST /posts/:id/like** - Authenticated users
  - Response: { like }
- **DELETE /posts/:id/like** - Like owner
  - Response: { success: true }
- **POST /posts/:id/repost** - Authenticated users
  - Body: { quote_content? }
  - Response: { repost }
- **DELETE /posts/:id/repost** - Repost owner
  - Response: { success: true }
- **POST /posts/:id/bookmark** - Authenticated users
  - Response: { bookmark }
- **DELETE /posts/:id/bookmark** - Bookmark owner
  - Response: { success: true }

## Relationships
- **POST /users/:id/follow** - Authenticated users
  - Response: { follow }
- **DELETE /users/:id/follow** - Follower
  - Response: { success: true }
- **POST /users/:id/block** - Authenticated users
  - Body: { is_mute: boolean }
  - Response: { block }
- **DELETE /users/:id/block** - Blocker
  - Response: { success: true }

## Messages
- **GET /conversations** - Authenticated users
  - Response: { conversations: [...] }
- **POST /conversations** - Authenticated users
  - Body: { participant_ids: [1,2,3] }
  - Response: { conversation }
- **GET /conversations/:id/messages** - Conversation participants
  - Response: { messages: [...] }
- **POST /conversations/:id/messages** - Conversation participants
  - Body: { content }
  - Response: { message }

## Notifications
- **GET /notifications** - Authenticated users
  - Response: { notifications: [...] }
- **PUT /notifications/:id/read** - Notification owner
  - Response: { notification }