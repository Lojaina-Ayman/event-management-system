# Member 2: Event management

Organizers can use `/my-events` after signing in to list, create, edit, and delete their own events. The route is protected by the organizer guard. Public event discovery remains at `/events` for member 3.

The Angular service expects the team API at `http://localhost:3000/api`:

- `GET /events/mine`
- `POST /events`
- `PUT /events/:id`
- `DELETE /events/:id`

Event inputs contain trimmed `title`, `description`, `category`, `location`, and an ISO UTC `startsAt` timestamp. Requests use the existing authentication cookie with credentials enabled.
