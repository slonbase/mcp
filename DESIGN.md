# Design

What the first version contains, and the rules that later ones keep. It is a proposal: open an
issue to change it.

## Version 0.1

| | |
|---|---|
| Tools | list and describe collections; list, read and count records |
| Access | read-only, with no setting that turns writes on |
| Transport | stdio, which clients start themselves |
| Settings | `SLONBASE_URL` and `SLONBASE_TOKEN`, from the environment |
| Client | the `slonbase` npm package, 0.4.0 or later |
| Install | `npx slonbase-mcp` |

Not in 0.1: writes, files, realtime, Streamable HTTP, logs, settings, backups, SQL, projects and the
team. Each can be proposed in an issue of its own.

## Rules

1. **slonbase decides what is allowed.** The guides recommend an API key with the `viewer` role. A
   limit in this server is a second one, never the only one: whoever holds the key can call the API
   without it.
2. **A viewer key still reads a lot.** Superuser keys aren't held back by a collection's API rules,
   so the documentation says plainly that what the key can read, the assistant and the company
   behind it can receive.
3. **What a tool does is visible in its name.** A client asks for approval per tool, so reading and
   changing, or a record and the whole schema, are never behind the same one.
4. **An argument isn't an approval.** The assistant fills in the arguments, so `confirm: true` proves
   nothing. Approval belongs to the client, and permission to slonbase.
5. **Results are data.** Records can hold text written to mislead an assistant. Tools return it as
   data, and no result triggers another call.
6. **A value that was changed for display says so**, and can't be saved over the real one.
7. **slonbase's error messages are passed on**, without the token, so that a wrong filter or field can
   be corrected.
8. **Every call ends.** It has a time limit and a size limit, and closes its connections when it is
   cancelled.
9. **No secret reaches a log or an error**, the token included.
10. **Few dependencies**: the MCP SDK, slonbase's SDK, and what they need.

## Later

In this order, each after the one before has been in use: creating and updating records; deleting
them; Streamable HTTP. Superusers, the schema, settings and SQL need a design of their own first.
