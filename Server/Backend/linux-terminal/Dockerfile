FROM debian:bookworm-slim

RUN apt-get update && apt-get install -y \
    bash coreutils iputils-ping nano socat git cmake build-essential \
    libjson-c-dev libwebsockets-dev libssl-dev zlib1g-dev pkg-config \
    curl ca-certificates && rm -rf /var/lib/apt/lists/*

RUN git clone --branch 1.6.3 https://github.com/tsl0922/ttyd.git /tmp/ttyd && \
    cd /tmp/ttyd && mkdir build && cd build && cmake .. && make && make install && \
    rm -rf /tmp/ttyd

RUN useradd -m restricteduser
RUN mkdir -p /home/restricteduser/cmds
RUN ln -s /bin/ls /home/restricteduser/cmds/ls && \
    ln -s /bin/pwd /home/restricteduser/cmds/pwd && \
    ln -s /bin/echo /home/restricteduser/cmds/echo && \
    ln -s /bin/cat /home/restricteduser/cmds/cat


USER restricteduser

EXPOSE 8080

CMD ["/usr/local/bin/ttyd", "-p", "8080", "-i", "0.0.0.0", "bash", "-l"]

