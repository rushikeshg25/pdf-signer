# Run the demo with Docker

Install a running Docker Engine or Docker Desktop with Compose v2. From the
repository root, run:

```sh
docker compose up --build --wait
```

Open **http://127.0.0.1:8080**. Follow the [demo walkthrough](DEMO.md): try a sample,
sign it, and download the verified PDF. You do not need Go, Node, Python, or a
signing key on the host to run this demo. The first build needs internet access
to pull the pinned builder image and Go dependencies. Runtime signing is offline.

If port 8080 is occupied:

```sh
DEMO_PORT=8081 docker compose up --build --wait
```

Inspect and stop only this Compose project:

```sh
docker compose ps
docker compose logs --tail 40 demo
docker compose down
```

Stopping does not delete browser-saved downloads. There are no named data volumes.
Restarting creates a fresh test identity; reload old tabs before signing again.
The health probe becomes unhealthy after the one-day identity expires; restart the
service to generate a new one. This demo deliberately has no automatic restart policy.

## What is packaged

The same image runs both the embedded browser UI and the existing single/batch
CLI. See [container CLI usage](CONTAINER-CLI.md) for read-only inputs, mounted keys,
output ownership, and durable publication.

The Dockerfile builds with the exact Go version in `go.mod` using an immutable
official-image digest, verifies dependency checksums, and copies the static binary
and license material into a `scratch` runtime. It contains no shell, package manager,
Node runtime, build toolchain, benchmark data, or signing keys. The build-context
allowlist excludes local work and dependency caches. The embedded synthetic sample
is the only runtime PDF fixture.

This follows Docker's [multi-stage build guidance](https://docs.docker.com/build/building/multi-stage/)
and [build recommendations](https://docs.docker.com/build/building/best-practices/).
A pinned digest fixes the builder input; it is not a vulnerability scan or a signed
supply-chain attestation. Update the Go version, digest, dependency checksums, and
verification evidence together when upgrading.

Set build provenance explicitly when creating a distributable image:

```sh
docker build --build-arg VERSION=demo-local \
  --build-arg REVISION="$(git rev-parse HEAD)" -t pdf-signer:local .
docker run --rm --network none pdf-signer:local version
```

No image is published to a registry by these commands or CI. Native-platform
build/run is tested on Linux. The Dockerfile accepts BuildKit's target architecture
arguments, but cross-platform runtime compatibility needs its own validation.

## Runtime boundaries

Compose publishes only `127.0.0.1`, runs UID/GID 65532, drops Linux capabilities,
and prevents privilege escalation. The root filesystem is read-only. Temporary
uploads use a 128 MiB tmpfs, with a 512 MiB memory limit, two CPUs, and 64 process IDs.
These are conservative demo bounds, not a measured production capacity promise.
They may need tuning for larger documents; the UI still limits each input to 8 MiB.

The container listener binds `0.0.0.0:8080` so Docker's port mapping works. Keep the
host side bound to loopback. Do not publish it with `-p 8080:8080` or put it behind
a public reverse proxy: the demo has no user accounts or production key service.
Containers do not make the underlying PDF parser safe for arbitrary hostile inputs.

Normal request completion cleans up task-owned files. Container stop discards the
tmpfs. A SIGTERM goes directly to the Go binary; Compose allows ten seconds before
forcing termination. The server attempts a five-second cooperative drain. The
built-in probe uses HTTP directly, so a shell or curl is not needed in the image.

## Troubleshooting and checks

If your selected Docker context is unavailable, inspect `docker context ls` and
select a known running daemon per command, for example `docker --context default
compose up --build --wait`. Do not reset Docker or delete other projects' data.

Use a different `DEMO_PORT` for an occupied host port. If health fails, inspect this
service's logs and exit state. An expired identity requires restart; an OOM kill
means the workload exceeded the memory bound. Do not silently remove limits when
presenting an untrusted or unexplained failing document.

With the developer Python/Node dependencies, OpenSSL 3, and Poppler installed:

```sh
docker build -t pdf-signer:local .
python3 scripts/check-docker-context.py
python3 scripts/check-container-image.py
python3 scripts/check-container-cli.py
python3 scripts/check-compose.py --browser
```

The Compose test uses a unique project and ephemeral host port, checks signatures
with pyHanko and Poppler, exercises Chrome, checks restart/session rotation and
shutdown, and removes only that test project's containers and network. Set
`DOCKER_CONTEXT` to target a particular daemon and `DEMO_PYTHON` to the benchmark
virtualenv Python when needed. Docker Desktop's Linux VM and bind-mount semantics
need separate validation on macOS; passing native macOS Go tests is not that test.
