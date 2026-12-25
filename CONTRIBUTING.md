# Contributing

Thank you for helping. Ideas, bug reports, documentation and code are all welcome.

- **Small fixes**: open a pull request.
- **New tools or larger changes**: open an issue first, so that we agree on the approach before you
  spend time on it. [DESIGN.md](DESIGN.md) has the scope and the rules.
- **Security problems**: not in a public issue, see [SECURITY.md](SECURITY.md).

The [code of conduct](https://github.com/ayeshrodz/slonbase/blob/main/CODE_OF_CONDUCT.md) is
slonbase's.

## Setup

Node.js 22.12 or later:

```sh
npm ci
npm test
```

The tests in `test/server` run against a real slonbase, with an empty PostgreSQL database:

```sh
export SLONBASE_BIN=/path/to/slonbase
export DATABASE_URL='postgres://postgres:postgres@127.0.0.1:5432/mcp?sslmode=disable'
npm run test:server
```

`scripts/test-server.sh` starts slonbase and gives the tests its address and an owner's sign-in, in
`TEST_URL`, `TEST_EMAIL` and `TEST_PASSWORD`.

## Pull requests

- One change in each, with tests and, for what users notice, documentation.
- A new tool has a test against a real slonbase, and one for what it must refuse.
- Sign off each commit with `git commit -s`. It says that you may contribute the change under the
  [Apache 2.0 license](LICENSE), as the [Developer Certificate of Origin](https://developercertificate.org)
  describes. You keep your copyright.

The maintainer reviews and merges every pull request. GitHub holds the checks of a first one until the
maintainer approves them.
