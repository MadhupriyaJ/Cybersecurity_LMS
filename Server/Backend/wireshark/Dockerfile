FROM debian:bookworm-slim 
 
# Install dependencies + Wireshark (CLI - tshark) 
RUN apt-get update && apt-get install -y \ 
    wireshark tshark tcpdump iputils-ping curl \ 
    git cmake build-essential libjson-c-dev libwebsockets-dev \ 
    libssl-dev zlib1g-dev pkg-config ca-certificates \ 
    && rm -rf /var/lib/apt/lists/* 
 
# Optional: ttyd install (web terminal support) 
RUN git clone --branch 1.6.3 https://github.com/tsl0922/ttyd.git /tmp/ttyd && \ 
    cd /tmp/ttyd && mkdir build && cd build && cmake .. && make && make install && \ 
    rm -rf /tmp/ttyd 
 
# Create non-root user 
RUN useradd -m captureuser 
 
USER captureuser 
 
EXPOSE 8082 
 
# Launch ttyd → browser la bash open agum, tshark run panna mudiyum 
CMD ["/usr/local/bin/ttyd", "-p", "8082", "-i", "0.0.0.0", "bash", "-l"]