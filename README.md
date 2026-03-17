<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

This project includes a simple authentication flow with:

- `POST /auth/login` for username/password login
- `GET /me` for retrieving current user profile by JWT token

## API endpoints

### `POST /auth/login`

Authenticates a user and returns a JWT access token.

- **Request body**
  - `username` (string)
  - `password` (string)
- **Success response**: `200 OK`
  - `{ "access_token": "<jwt>" }`
- **Error response**: `401 Unauthorized`
  - Invalid username or password

Example:

```bash
curl -i -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"changeme"}'
```

### `GET /me`

Returns information about the currently authenticated user.

- **Auth**: `Authorization: Bearer <token>`
- **Success response**: `200 OK`
  - `{ "id": 1, "name": "john" }`
- **Error response**: `401 Unauthorized`
  - Missing, invalid, or expired JWT token

Example:

```bash
curl -i http://localhost:3000/me \
  -H "Authorization: Bearer <jwt_token>"
```

## How to run with curl

1. Start the server:

```bash
npm install
npm run start:dev
```

2. Login and copy token from response:

```bash
curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"changeme"}'
```

3. Use the token in `/me` request:

```bash
curl -s http://localhost:3000/me \
  -H "Authorization: Bearer <paste_access_token_here>"
```

## Test data and users

Users are stored in memory (`UsersService`) and use bcrypt password hashes.

- `id: 1`, `name: "john"`, plain password: `changeme`
- `id: 2`, `name: "maria"`, plain password: `guess`

Sample invalid credentials for negative testing:

- `{"username":"john","password":"wrong-password"}`
- `{"username":"unknown","password":"changeme"}`

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```



