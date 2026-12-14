FROM golang:1.27.4-bookworm@sha256:ce59b41415e2524ae99926fe1f37ce48ba8c194dcbd2a56a65436cdcefa2bd34 AS build
WORKDIR /src
ENV CGO_ENABLED=0 GOWORK=off GOTOOLCHAIN=local
COPY go.mod go.sum ./
RUN go mod download && go mod verify
COPY cmd/ ./cmd/
COPY internal/ ./internal/
ARG TARGETOS=linux
ARG TARGETARCH
ARG VERSION=dev-container
RUN GOOS=$TARGETOS GOARCH=$TARGETARCH go build -trimpath -buildvcs=false \
    -ldflags="-s -w -buildid= -X github.com/rushikeshg25/pdf-signer/internal/cli.Version=$VERSION" \
    -o /out/pdf-signer ./cmd/pdf-signer \
    && mkdir /out/tmp && chmod 1777 /out/tmp

FROM scratch
ARG REVISION=unknown
LABEL org.opencontainers.image.title="pdf-signer" \
      org.opencontainers.image.description="Local PDF signing CLI and disposable demo UI" \
      org.opencontainers.image.source="https://github.com/rushikeshg25/pdf-signer" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.revision=$REVISION
COPY --from=build /out/pdf-signer /pdf-signer
COPY --from=build /out/tmp /tmp
COPY LICENSE THIRD_PARTY_NOTICES.md /licenses/
COPY LICENSES/ /licenses/upstream/
USER 65532:65532
WORKDIR /tmp
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 CMD ["/pdf-signer", "healthcheck"]
ENTRYPOINT ["/pdf-signer"]
CMD ["demo", "--listen", "0.0.0.0:8080"]
