# slonbase MCP server

A server for the [Model Context Protocol](https://modelcontextprotocol.io) (MCP), which connects AI
clients to [slonbase](https://slonbase.com), the open-source backend platform on PostgreSQL. With
it, an assistant can look at a project's collections and read its records.

> **Nothing to install yet.** The project is starting, and its first version is being planned:
> [DESIGN.md](DESIGN.md) says what goes in it. To help, see [CONTRIBUTING.md](CONTRIBUTING.md).

## The first version

- **Read-only**: collections and records. Writes come later, in small steps.
- **Built on [slonbase's JavaScript SDK](https://github.com/slonbase/js-sdk)**, not a second client.
- **One command to run**, with `npx`.
- **Used with a viewer API key**, so that slonbase itself refuses every change.

## Credits

The idea, and the first implementation of it, are from
[@stackblaze-adam](https://github.com/stackblaze-adam), in
[ayeshrodz/slonbase#571](https://github.com/ayeshrodz/slonbase/pull/571).

## License

[Apache 2.0](LICENSE).
