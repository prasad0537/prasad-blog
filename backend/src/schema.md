# MongoDB Schema

## users
- `name`: string, required
- `email`: string, unique, required
- `password`: bcrypt hash, required
- `role`: `admin` or `reader`
- `createdAt`, `updatedAt`

## posts
- `title`: string, required
- `slug`: string, unique, indexed
- `excerpt`: string, required
- `content`: markdown string
- `category`: string
- `tags`: string array
- `featured`: boolean
- `likes`: number
- `comments`: embedded comments with `name`, `email`, `message`, `approved`
- `author`: user reference
- `createdAt`, `updatedAt`

## contactmessages
- `name`, `email`, `subject`, `message`
- `createdAt`, `updatedAt`

## newslettersubscribers
- `email`: string, unique
- `source`: string
- `createdAt`, `updatedAt`
