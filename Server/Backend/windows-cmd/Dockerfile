FROM debian:bookworm-slim

RUN apt-get update && apt-get install -y \
    busybox git cmake build-essential libjson-c-dev libwebsockets-dev \
    libssl-dev zlib1g-dev pkg-config curl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

RUN git clone --branch 1.6.3 https://github.com/tsl0922/ttyd.git /tmp/ttyd && \
    cd /tmp/ttyd && mkdir build && cd build && cmake .. && make && make install && \
    rm -rf /tmp/ttyd

EXPOSE 8081

CMD ["/usr/local/bin/ttyd", "-p", "8081", "-i", "0.0.0.0", "busybox", "ash"]

