# Publication workflow

Make and preview website changes locally first. When the user explicitly asks to publish, check the tracked `docs/` output and use the Cloudflare deploy and verification steps in `hosting/README.md`. A Git push alone does not publish canis.li.

Verify preview changes through the running Hugo server; if it serves stale configuration, restart it and check the HTTP response instead of rebuilding into its active destination.

For link previews, preserve pending image loads during automatic keyboard-focus scrolling and check that the link is still onscreen before displaying the image.

When editing or renaming a blog, identify it by its content: the animation research article and the personal life blog are separate pages. Resolve ambiguous references from the user's stated intent rather than the ambient browser URL.
