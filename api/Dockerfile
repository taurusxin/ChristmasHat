FROM golang:1.23-alpine AS builder
WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /hat-counter .

FROM alpine:3.21
RUN apk add --no-cache ca-certificates tzdata
WORKDIR /app
COPY --from=builder /hat-counter /app/hat-counter

ENV PORT=8080
ENV DATA_FILE=/app/data/counter.json
EXPOSE 8080
VOLUME ["/app/data"]

ENTRYPOINT ["/app/hat-counter"]
