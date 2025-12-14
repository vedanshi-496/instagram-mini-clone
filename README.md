# Instagram Mini Clone

## Project Overview
This project is a mini version of Instagram built using Node.js and MySQL.
It supports user authentication, posting images, following users, and
viewing a personalized feed.

## Tech Stack
- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication

## Database Design
(Explain tables here)

## API Design
(List endpoints here)

## Setup Instructions
1. Clone the repository
2. Run npm install
3. Create .env file
4. Start server using node server.js

## Testing
All APIs can be tested using the provided Postman collection.

## Features Implemented
- User registration and login
- Create posts
- Follow/unfollow users
- Like and comment on posts
- Personalized feed

## Database Schema

### Users
- id (PK)
- username
- email
- password

### Posts
- id (PK)
- imageUrl
- caption
- userId (FK → Users)

### Comments
- id (PK)
- text
- userId (FK → Users)
- postId (FK → Posts)

### Likes
- id (PK)
- userId (FK → Users)
- postId (FK → Posts)

### Follows
- followerId (FK → Users)
- followingId (FK → Users)
