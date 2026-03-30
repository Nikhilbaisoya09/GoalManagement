# Authentication Method

**Recommended:** JWT (JSON Web Tokens) with refresh tokens for session management.

## Implementation Details

- **Login:** Validate credentials, return access_token (15-30 min expiry) + refresh_token (7-30 days)
- **API Calls:** Include access_token in Authorization header: `Bearer <token>`
- **Token Refresh:** POST /auth/refresh with refresh_token to get new access_token
- **Logout:** Invalidate refresh_token on server
- **Security:** Use HTTPS, store tokens securely (httpOnly cookies for web), implement rate limiting

## Why JWT?
- Stateless, scalable
- Works well with REST APIs
- Standard and widely supported
- Can include user claims without DB lookups